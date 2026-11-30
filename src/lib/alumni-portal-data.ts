export type AlumniRequestStatus = "pending" | "accepted" | "declined";

export type AlumniMentorshipRequest = {
  id: string;
  studentId: string;
  studentName: string;
  initials: string;
  profileSummary: string;
  department: string;
  year: string;
  guidanceAreas: string[];
  sessionType: string;
  requestedFor: string;
  requestedOn: string;
  status: AlumniRequestStatus;
};

export type AlumniSession = {
  id: string;
  studentId: string;
  studentName: string;
  initials: string;
  sessionType: string;
  scheduledAt: string;
  status: "upcoming" | "completed" | "cancelled";
};

export type AlumniProfile = {
  name: string;
  designation: string;
  company: string;
  graduationYear: string;
  department: string;
  about: string;
  focusAreas: string[];
  linkedinUrl: string;
  visibility: "campus" | "public";
};

export type AlumniAvailabilitySlot = {
  id: string;
  day: string;
  startTime: string;
  durationMinutes: number;
  enabled: boolean;
};

export type AlumniInterviewExperience = {
  id: string;
  company: string;
  role: string;
  year: string;
  rounds: string[];
  learning: string;
  sharedOn: string;
};

export type AlumniActivity = {
  id: string;
  title: string;
  detail: string;
  date: string;
  tint: "sage" | "pink" | "blue" | "yellow";
};

export type AlumniPortalState = {
  profile: AlumniProfile;
  availability: AlumniAvailabilitySlot[];
  requests: AlumniMentorshipRequest[];
  sessions: AlumniSession[];
  activities: AlumniActivity[];
  interviewExperiences: AlumniInterviewExperience[];
  savedResourceIds: string[];
};

export const alumniProfile = {
  name: "Kabir Kapoor",
  designation: "Software Engineer",
  company: "Northstar Labs",
  welcomeMessage:
    "Your experience can make the next step feel a little less daunting. Here’s what’s happening in your mentoring space.",
} as const;

export const initialAlumniPortalState: AlumniPortalState = {
  profile: {
    name: alumniProfile.name,
    designation: alumniProfile.designation,
    company: alumniProfile.company,
    graduationYear: "2020",
    department: "Computer Science",
    about: "",
    focusAreas: ["DSA practice", "System design", "Early career"],
    linkedinUrl: "",
    visibility: "campus",
  },
  availability: [
    {
      id: "availability-wednesday-1",
      day: "Wednesday",
      startTime: "18:00",
      durationMinutes: 45,
      enabled: true,
    },
    {
      id: "availability-saturday-1",
      day: "Saturday",
      startTime: "11:00",
      durationMinutes: 45,
      enabled: true,
    },
  ],
  requests: [
    {
      id: "request-aditi-shah",
      studentId: "aditi-shah",
      studentName: "Aditi Shah",
      initials: "AS",
      profileSummary: "Curious about backend engineering and building reliable products.",
      department: "Computer Science",
      year: "Final year · Class of 2027",
      guidanceAreas: ["System design", "Early career"],
      sessionType: "Career conversation",
      requestedFor: "2026-12-03T18:00:00+05:30",
      requestedOn: "2026-11-30",
      status: "pending",
    },
    {
      id: "request-rohan-desai",
      studentId: "rohan-desai",
      studentName: "Rohan Desai",
      initials: "RD",
      profileSummary: "Preparing for technical interviews and looking for a practical plan.",
      department: "Information Technology",
      year: "Third year · Class of 2028",
      guidanceAreas: ["DSA practice", "Interview preparation"],
      sessionType: "Mock interview",
      requestedFor: "2026-12-04T19:00:00+05:30",
      requestedOn: "2026-11-29",
      status: "pending",
    },
    {
      id: "request-ananya-kulkarni",
      studentId: "ananya-kulkarni",
      studentName: "Ananya Kulkarni",
      initials: "AK",
      profileSummary: "Exploring product engineering roles after a campus project internship.",
      department: "Electronics & Communication",
      year: "Final year · Class of 2027",
      guidanceAreas: ["Project portfolio", "Career direction"],
      sessionType: "Career conversation",
      requestedFor: "2026-12-06T11:00:00+05:30",
      requestedOn: "2026-11-28",
      status: "pending",
    },
  ],
  sessions: [
    {
      id: "session-priya-upcoming",
      studentId: "priya-nair",
      studentName: "Priya Nair",
      initials: "PN",
      sessionType: "Mock interview",
      scheduledAt: "2026-12-02T18:00:00+05:30",
      status: "upcoming",
    },
    {
      id: "session-vihaan-upcoming",
      studentId: "vihaan-patel",
      studentName: "Vihaan Patel",
      initials: "VP",
      sessionType: "Career conversation",
      scheduledAt: "2026-12-05T17:30:00+05:30",
      status: "upcoming",
    },
    {
      id: "session-meera-1",
      studentId: "meera-shah",
      studentName: "Meera Shah",
      initials: "MS",
      sessionType: "Career conversation",
      scheduledAt: "2026-11-26T18:00:00+05:30",
      status: "completed",
    },
    {
      id: "session-isha-1",
      studentId: "isha-iyer",
      studentName: "Isha Iyer",
      initials: "II",
      sessionType: "Mock interview",
      scheduledAt: "2026-11-24T17:00:00+05:30",
      status: "completed",
    },
    {
      id: "session-meera-2",
      studentId: "meera-shah",
      studentName: "Meera Shah",
      initials: "MS",
      sessionType: "Resume review",
      scheduledAt: "2026-11-20T18:30:00+05:30",
      status: "completed",
    },
    {
      id: "session-isha-2",
      studentId: "isha-iyer",
      studentName: "Isha Iyer",
      initials: "II",
      sessionType: "Career conversation",
      scheduledAt: "2026-11-17T17:00:00+05:30",
      status: "completed",
    },
  ],
  activities: [
    {
      id: "activity-accepted",
      title: "Mentorship request accepted",
      detail: "You made time for a new conversation with a student.",
      date: "Nov 29",
      tint: "sage",
    },
    {
      id: "activity-session",
      title: "Session completed",
      detail: "You helped Isha prepare for her first technical interview.",
      date: "Nov 24",
      tint: "blue",
    },
    {
      id: "activity-experience",
      title: "Interview experience shared",
      detail: "Your Northstar Labs interview notes are now in the student library.",
      date: "Nov 21",
      tint: "pink",
    },
    {
      id: "activity-availability",
      title: "Availability updated",
      detail: "Two mentoring openings are available this week.",
      date: "Nov 18",
      tint: "yellow",
    },
  ],
  interviewExperiences: [],
  savedResourceIds: [],
};

export function getAlumniInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "AL"
  );
}

export function getAlumniProfileCompletion(profile: AlumniProfile): number {
  const completedFields = [
    profile.name.trim().length > 0,
    profile.designation.trim().length > 0,
    profile.company.trim().length > 0,
    profile.graduationYear.trim().length > 0,
    profile.department.trim().length > 0,
    profile.about.trim().length > 0,
    profile.focusAreas.length > 0,
  ].filter(Boolean).length;
  return Math.round((completedFields / 7) * 100);
}

export function getAlumniAvailabilitySummary(availability: AlumniAvailabilitySlot[]) {
  const openSlots = availability.filter((slot) => slot.enabled).length;
  return {
    openSlots,
    label: openSlots ? "Available for mentoring" : "Not currently available",
    detail: openSlots
      ? `${openSlots} ${openSlots === 1 ? "opening" : "openings"} this week`
      : "Turn on a weekly slot to receive requests",
  };
}

export function getAlumniDashboardMetrics(state: AlumniPortalState) {
  const completedSessions = state.sessions.filter((session) => session.status === "completed");
  return {
    pendingRequests: state.requests.filter((request) => request.status === "pending").length,
    upcomingSessions: state.sessions.filter((session) => session.status === "upcoming").length,
    completedSessions: completedSessions.length,
    studentsMentored: new Set(completedSessions.map((session) => session.studentId)).size,
  };
}
