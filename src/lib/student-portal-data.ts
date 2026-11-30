export type Opportunity = {
  id: string;
  company: string;
  role: string;
  category: string;
  location: string;
  workMode: string;
  compensation: string;
  deadline: string;
  deadlineLabel: string;
  batch: string;
  minCgpa: number;
  eligibleBranches: string[];
  skills: string[];
  summary: string;
  description: string[];
  rounds: string[];
  tint: "sage" | "pink" | "blue" | "yellow" | "lavender";
};

export const opportunities: Opportunity[] = [
  {
    id: "northstar-software-2027",
    company: "Northstar Labs",
    role: "Software Engineer",
    category: "Engineering",
    location: "Bengaluru",
    workMode: "Hybrid",
    compensation: "18–24 LPA",
    deadline: "2026-12-06",
    deadlineLabel: "Dec 6, 2026",
    batch: "2027",
    minCgpa: 7.5,
    eligibleBranches: ["Computer Science", "Information Technology", "Electronics"],
    skills: ["Data structures", "TypeScript", "Problem solving"],
    summary: "Build thoughtful tools for teams solving complex problems.",
    description: [
      "Northstar Labs is looking for curious engineers to join a small product team. You will work alongside design and research partners to ship reliable features used by growing teams.",
      "The placement process includes an online assessment, two technical conversations, and a final team-fit discussion.",
    ],
    rounds: [
      "Online assessment",
      "Technical interview 1",
      "Technical interview 2",
      "Team conversation",
    ],
    tint: "sage",
  },
  {
    id: "cloudharbor-data-2027",
    company: "Cloudharbor",
    role: "Data Analyst",
    category: "Data & Analytics",
    location: "Pune",
    workMode: "Hybrid",
    compensation: "12–16 LPA",
    deadline: "2026-12-11",
    deadlineLabel: "Dec 11, 2026",
    batch: "2027",
    minCgpa: 7,
    eligibleBranches: ["Computer Science", "Information Technology", "Electronics", "Mathematics"],
    skills: ["SQL", "Python", "Data storytelling"],
    summary: "Turn customer signals into clear decisions for product teams.",
    description: [
      "Join Cloudharbor's insights team and help partners understand how customers use its collaboration products.",
      "The role combines exploratory analysis, dashboard design, and clear written communication with cross-functional teams.",
    ],
    rounds: [
      "Aptitude & SQL assessment",
      "Case discussion",
      "Analytics interview",
      "People conversation",
    ],
    tint: "blue",
  },
  {
    id: "pixel-and-paper-design-2027",
    company: "Pixel & Paper",
    role: "Product Design Associate",
    category: "Design",
    location: "Mumbai",
    workMode: "On-site",
    compensation: "10–14 LPA",
    deadline: "2026-12-14",
    deadlineLabel: "Dec 14, 2026",
    batch: "2027",
    minCgpa: 6.5,
    eligibleBranches: ["All branches"],
    skills: ["Figma", "Interaction design", "Prototyping"],
    summary: "Make complex workflows feel calm, clear, and human.",
    description: [
      "Pixel & Paper is a product studio working with early-stage teams. Designers here shape a product from the first sketch through implementation.",
      "Candidates should bring a portfolio with one or two projects that explain their process and decisions.",
    ],
    rounds: ["Portfolio review", "Design exercise", "Critique conversation", "Team interview"],
    tint: "pink",
  },
  {
    id: "summit-consulting-2027",
    company: "Summit & Co.",
    role: "Business Analyst",
    category: "Consulting",
    location: "Gurugram",
    workMode: "On-site",
    compensation: "14–18 LPA",
    deadline: "2026-12-18",
    deadlineLabel: "Dec 18, 2026",
    batch: "2027",
    minCgpa: 7,
    eligibleBranches: ["All branches"],
    skills: ["Structured thinking", "Communication", "Excel"],
    summary: "Help teams untangle important questions and turn them into action.",
    description: [
      "Summit & Co. partners with organizations on strategy, operations, and customer experience.",
      "The analyst role offers varied project work, close mentorship, and a learning path for new graduates.",
    ],
    rounds: ["Online assessment", "Group case", "Case interview", "Final conversation"],
    tint: "yellow",
  },
  {
    id: "meridian-fintech-2027",
    company: "Meridian Pay",
    role: "Associate Product Analyst",
    category: "Product",
    location: "Remote · India",
    workMode: "Remote-first",
    compensation: "16–20 LPA",
    deadline: "2026-12-20",
    deadlineLabel: "Dec 20, 2026",
    batch: "2027",
    minCgpa: 7.2,
    eligibleBranches: ["Computer Science", "Information Technology", "Electronics", "Mathematics"],
    skills: ["Product sense", "SQL", "Clear writing"],
    summary: "Work with product teams making everyday payments simpler.",
    description: [
      "Meridian Pay builds payment experiences for independent businesses across India.",
      "This role supports product discovery, feature measurement, and experiments with engineering and design partners.",
    ],
    rounds: ["Product exercise", "Data conversation", "Product interview", "Team conversation"],
    tint: "lavender",
  },
];

export type StudentApplication = {
  id: string;
  opportunityId: string;
  status: "Application sent" | "Assessment" | "Interview" | "Offer" | "Not selected";
  stage: string;
  appliedOn: string;
  updatedOn: string;
};

export type StudentNotification = {
  id: string;
  title: string;
  body: string;
  category: "Deadline" | "Application" | "Community" | "Platform";
  date: string;
  href: string;
};

export const notifications: StudentNotification[] = [
  {
    id: "northstar-deadline",
    title: "Northstar Labs applications close soon",
    body: "There are a few days left to review the role and submit your application.",
    category: "Deadline",
    date: "Today",
    href: "/student/opportunities/northstar-software-2027",
  },
  {
    id: "cloudharbor-assessment",
    title: "Your Cloudharbor assessment is coming up",
    body: "Take a look at the assessment outline and set aside a quiet hour.",
    category: "Application",
    date: "Yesterday",
    href: "/student/applications",
  },
  {
    id: "alumni-ama",
    title: "An alumni Q&A is happening this week",
    body: "Join the product careers conversation in the peer-learning space.",
    category: "Community",
    date: "Nov 27",
    href: "/student/peer-learning",
  },
  {
    id: "profile-nudge",
    title: "Make your profile easier to discover",
    body: "Add your preferred career tracks and preparation interests.",
    category: "Platform",
    date: "Nov 25",
    href: "/student/profile",
  },
];

export type InterviewDebrief = {
  id: string;
  company: string;
  role: string;
  year: string;
  author: string;
  department: string;
  category: string;
  difficulty: "Warm-up" | "Steady" | "Challenging";
  duration: string;
  summary: string;
  rounds: { title: string; detail: string }[];
  tips: string[];
};

export const interviewDebriefs: InterviewDebrief[] = [
  {
    id: "northstar-swe-2026",
    company: "Northstar Labs",
    role: "Software Engineer",
    year: "2026",
    author: "Aarav M.",
    department: "Computer Science",
    category: "Engineering",
    difficulty: "Steady",
    duration: "3 rounds · 2 days",
    summary:
      "A practical, thoughtful process focused on fundamentals and how you explain decisions.",
    rounds: [
      {
        title: "Online assessment",
        detail:
          "Two coding questions on arrays and graphs, plus a short debugging task. Partial progress and clear reasoning mattered.",
      },
      {
        title: "Technical conversation",
        detail:
          "We discussed one project, then worked through a small data-structure problem together. The interviewer offered hints when I explained my thinking.",
      },
      {
        title: "Team conversation",
        detail:
          "Mostly about collaboration, feedback, and what I had learned from a project that did not go to plan.",
      },
    ],
    tips: [
      "Talk through your approach before coding.",
      "Revisit one project deeply rather than memorizing many.",
      "Ask clarifying questions about constraints.",
    ],
  },
  {
    id: "cloudharbor-analyst-2026",
    company: "Cloudharbor",
    role: "Data Analyst",
    year: "2026",
    author: "Nisha K.",
    department: "Information Technology",
    category: "Data & Analytics",
    difficulty: "Challenging",
    duration: "4 rounds · 1 week",
    summary:
      "SQL and a product case were paired with a strong emphasis on communicating trade-offs.",
    rounds: [
      {
        title: "SQL screen",
        detail: "Joins, grouping, and a window function against a small customer-orders dataset.",
      },
      {
        title: "Product case",
        detail:
          "Explore a change in weekly active users. I outlined segments, checked instrumentation, and proposed next steps.",
      },
      {
        title: "Analytics deep dive",
        detail: "Questions about a dashboard project on my resume and how I handled missing data.",
      },
      {
        title: "Team conversation",
        detail:
          "A relaxed conversation about partnering with product managers and writing clear analysis.",
      },
    ],
    tips: [
      "Practice explaining SQL results in plain language.",
      "State assumptions before solving a product case.",
      "Be honest about what you would investigate next.",
    ],
  },
  {
    id: "pixel-paper-design-2026",
    company: "Pixel & Paper",
    role: "Product Design Associate",
    year: "2026",
    author: "Rhea P.",
    department: "Human-Computer Interaction",
    category: "Design",
    difficulty: "Warm-up",
    duration: "3 rounds · 1 week",
    summary: "A portfolio-led process that rewarded clarity around research and iteration.",
    rounds: [
      {
        title: "Portfolio conversation",
        detail:
          "I shared two projects and explained the user problem, constraints, and iterations behind each.",
      },
      {
        title: "Design exercise",
        detail:
          "A short, time-boxed prompt to improve a small everyday workflow. I mapped the flow before polishing screens.",
      },
      {
        title: "Critique & team fit",
        detail:
          "We walked through feedback on the exercise and talked about collaboration with engineers.",
      },
    ],
    tips: [
      "Show rough work and iterations, not only polished screens.",
      "Tie design decisions to user evidence.",
      "Leave room for questions in your portfolio walkthrough.",
    ],
  },
];

export type Mentor = {
  id: string;
  name: string;
  initials: string;
  role: string;
  company: string;
  experience: string;
  focus: string[];
  nextSlot: string;
  tint: "sage" | "pink" | "blue" | "yellow";
};

export const mentors: Mentor[] = [
  {
    id: "meera-rao",
    name: "Meera Rao",
    initials: "MR",
    role: "Senior Product Designer",
    company: "Pixel & Paper",
    experience: "Class of 2021 · 5 years",
    focus: ["Portfolio reviews", "Design interviews", "Product thinking"],
    nextSlot: "Dec 3 · 6:00 PM",
    tint: "pink",
  },
  {
    id: "kabir-kapoor",
    name: "Kabir Kapoor",
    initials: "KK",
    role: "Software Engineer",
    company: "Northstar Labs",
    experience: "Class of 2020 · 6 years",
    focus: ["DSA practice", "System design", "Early career"],
    nextSlot: "Dec 4 · 7:00 PM",
    tint: "sage",
  },
  {
    id: "ananya-joshi",
    name: "Ananya Joshi",
    initials: "AJ",
    role: "Data Science Manager",
    company: "Cloudharbor",
    experience: "Class of 2019 · 7 years",
    focus: ["Analytics cases", "SQL interviews", "Career pivots"],
    nextSlot: "Dec 6 · 11:00 AM",
    tint: "blue",
  },
];

export type PeerGroup = {
  id: string;
  name: string;
  topic: string;
  members: number;
  nextMeetup: string;
  tint: "sage" | "pink" | "blue" | "yellow";
};

export const peerGroups: PeerGroup[] = [
  {
    id: "dsa-study-circle",
    name: "DSA Study Circle",
    topic: "Daily practice · all levels",
    members: 84,
    nextMeetup: "Today · 8:00 PM",
    tint: "sage",
  },
  {
    id: "product-portfolio",
    name: "Product & Portfolio Club",
    topic: "Design, research, and product",
    members: 46,
    nextMeetup: "Dec 2 · 6:30 PM",
    tint: "pink",
  },
  {
    id: "analytics-lab",
    name: "Analytics Lab",
    topic: "SQL, cases, and dashboards",
    members: 61,
    nextMeetup: "Dec 3 · 7:00 PM",
    tint: "blue",
  },
  {
    id: "placement-accountability",
    name: "Placement Accountability",
    topic: "Small goals, steady progress",
    members: 108,
    nextMeetup: "Weekdays · 9:00 AM",
    tint: "yellow",
  },
];

export type LearningResource = {
  id: string;
  title: string;
  type: "Guide" | "Checklist" | "Practice set" | "Community notes";
  topic: string;
  readTime: string;
  summary: string;
  takeaways: string[];
};

export const learningResources: LearningResource[] = [
  {
    id: "resume-review",
    title: "A calm, practical resume review checklist",
    type: "Checklist",
    topic: "Applications",
    readTime: "6 min",
    summary: "A peer-reviewed checklist for making your resume easier to scan and discuss.",
    takeaways: [
      "Lead with outcomes and context.",
      "Keep each bullet focused on one contribution.",
      "Read it aloud before sharing.",
    ],
  },
  {
    id: "technical-interview",
    title: "Talking through a technical problem",
    type: "Guide",
    topic: "Engineering",
    readTime: "9 min",
    summary: "A simple way to structure a technical interview answer without sounding rehearsed.",
    takeaways: [
      "Clarify the goal.",
      "Compare a straightforward approach with alternatives.",
      "Test edge cases and communicate complexity.",
    ],
  },
  {
    id: "sql-practice",
    title: "SQL practice set: joins to window functions",
    type: "Practice set",
    topic: "Data & Analytics",
    readTime: "12 questions",
    summary: "A graduated set of query prompts shared by the student analytics circle.",
    takeaways: [
      "Start with the expected grain of the result.",
      "Sketch the join before writing it.",
      "Explain what a window adds beyond grouping.",
    ],
  },
  {
    id: "portfolio-story",
    title: "A portfolio story that shows your decisions",
    type: "Community notes",
    topic: "Design",
    readTime: "7 min",
    summary: "Notes from an alumni portfolio clinic on showing constraints, choices, and learning.",
    takeaways: [
      "Name the user and the constraint.",
      "Show one important iteration.",
      "Close with what you would improve next.",
    ],
  },
  {
    id: "case-interview",
    title: "A first framework for campus case interviews",
    type: "Guide",
    topic: "Consulting",
    readTime: "8 min",
    summary: "A starting point for structuring open-ended business questions with care.",
    takeaways: [
      "Ask what success means.",
      "Create a small, relevant structure.",
      "Summarize insights before recommending action.",
    ],
  },
];
