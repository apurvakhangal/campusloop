import { useSyncExternalStore } from "react";

import {
  initialAlumniPortalState,
  type AlumniActivity,
  type AlumniAvailabilitySlot,
  type AlumniInterviewExperience,
  type AlumniMentorshipRequest,
  type AlumniPortalState,
  type AlumniProfile,
  type AlumniSession,
} from "@/lib/alumni-portal-data";

export type AlumniPortalSnapshot = {
  state: AlumniPortalState;
  persistenceWarning: string;
};

const storageKey = "campusloop.alumni-portal.demo";
let snapshot: AlumniPortalSnapshot = {
  state: initialAlumniPortalState,
  persistenceWarning: "",
};
const serverSnapshot: AlumniPortalSnapshot = {
  state: initialAlumniPortalState,
  persistenceWarning: "",
};
let initialized = false;
const listeners = new Set<() => void>();

function isRequest(value: unknown): value is AlumniMentorshipRequest {
  if (!value || typeof value !== "object") return false;
  const request = value as Partial<AlumniMentorshipRequest>;
  return (
    typeof request.id === "string" &&
    typeof request.studentId === "string" &&
    typeof request.studentName === "string" &&
    typeof request.initials === "string" &&
    typeof request.profileSummary === "string" &&
    typeof request.department === "string" &&
    typeof request.year === "string" &&
    Array.isArray(request.guidanceAreas) &&
    request.guidanceAreas.every((area) => typeof area === "string") &&
    typeof request.sessionType === "string" &&
    typeof request.requestedFor === "string" &&
    typeof request.requestedOn === "string" &&
    ["pending", "accepted", "declined"].includes(request.status ?? "")
  );
}

function isSession(value: unknown): value is AlumniSession {
  if (!value || typeof value !== "object") return false;
  const session = value as Partial<AlumniSession>;
  return (
    typeof session.id === "string" &&
    typeof session.studentId === "string" &&
    typeof session.studentName === "string" &&
    typeof session.initials === "string" &&
    typeof session.sessionType === "string" &&
    typeof session.scheduledAt === "string" &&
    ["upcoming", "completed", "cancelled"].includes(session.status ?? "")
  );
}

function isProfile(value: unknown): value is AlumniProfile {
  if (!value || typeof value !== "object") return false;
  const profile = value as Partial<AlumniProfile>;
  return (
    typeof profile.name === "string" &&
    typeof profile.designation === "string" &&
    typeof profile.company === "string" &&
    typeof profile.graduationYear === "string" &&
    typeof profile.department === "string" &&
    typeof profile.about === "string" &&
    Array.isArray(profile.focusAreas) &&
    profile.focusAreas.every((area) => typeof area === "string") &&
    typeof profile.linkedinUrl === "string" &&
    ["campus", "public"].includes(profile.visibility ?? "")
  );
}

function isAvailabilitySlot(value: unknown): value is AlumniAvailabilitySlot {
  if (!value || typeof value !== "object") return false;
  const slot = value as Partial<AlumniAvailabilitySlot>;
  return (
    typeof slot.id === "string" &&
    typeof slot.day === "string" &&
    typeof slot.startTime === "string" &&
    typeof slot.durationMinutes === "number" &&
    typeof slot.enabled === "boolean"
  );
}

function isInterviewExperience(value: unknown): value is AlumniInterviewExperience {
  if (!value || typeof value !== "object") return false;
  const experience = value as Partial<AlumniInterviewExperience>;
  return (
    typeof experience.id === "string" &&
    typeof experience.company === "string" &&
    typeof experience.role === "string" &&
    typeof experience.year === "string" &&
    Array.isArray(experience.rounds) &&
    experience.rounds.every((round) => typeof round === "string") &&
    typeof experience.learning === "string" &&
    typeof experience.sharedOn === "string"
  );
}

function isActivity(value: unknown): value is AlumniActivity {
  if (!value || typeof value !== "object") return false;
  const activity = value as Partial<AlumniActivity>;
  return (
    typeof activity.id === "string" &&
    typeof activity.title === "string" &&
    typeof activity.detail === "string" &&
    typeof activity.date === "string" &&
    ["sage", "pink", "blue", "yellow"].includes(activity.tint ?? "")
  );
}

function normalizeAlumniPortalState(value: unknown): AlumniPortalState | undefined {
  if (!value || typeof value !== "object") return undefined;
  const state = value as Partial<AlumniPortalState>;
  if (
    !Array.isArray(state.requests) ||
    !state.requests.every(isRequest) ||
    !Array.isArray(state.sessions) ||
    !state.sessions.every(isSession) ||
    !Array.isArray(state.activities) ||
    !state.activities.every(isActivity)
  ) {
    return undefined;
  }

  return {
    profile: isProfile(state.profile) ? state.profile : initialAlumniPortalState.profile,
    availability:
      Array.isArray(state.availability) && state.availability.every(isAvailabilitySlot)
        ? state.availability
        : initialAlumniPortalState.availability,
    requests: state.requests,
    sessions: state.sessions,
    activities: state.activities,
    interviewExperiences:
      Array.isArray(state.interviewExperiences) &&
      state.interviewExperiences.every(isInterviewExperience)
        ? state.interviewExperiences
        : [],
    savedResourceIds:
      Array.isArray(state.savedResourceIds) &&
      state.savedResourceIds.every((id) => typeof id === "string")
        ? state.savedResourceIds
        : [],
  };
}

function initializeStore(): void {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  try {
    const raw = window.sessionStorage.getItem(storageKey);
    if (!raw) return;
    const value = normalizeAlumniPortalState(JSON.parse(raw) as unknown);
    if (!value) {
      console.error("The Alumni workspace demo data in this browser tab has an invalid shape.");
      window.sessionStorage.removeItem(storageKey);
      return;
    }
    snapshot = { state: value, persistenceWarning: "" };
  } catch (error) {
    console.error("Unable to read Alumni workspace demo data from this browser tab.", error);
    snapshot = {
      state: initialAlumniPortalState,
      persistenceWarning:
        "This browser tab cannot read saved demo changes. Changes may not persist after refresh.",
    };
  }
}

function getSnapshot(): AlumniPortalSnapshot {
  initializeStore();
  return snapshot;
}

function getServerSnapshot(): AlumniPortalSnapshot {
  return serverSnapshot;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useAlumniPortalState(): AlumniPortalSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function updateAlumniPortalState(
  update: (current: AlumniPortalState) => AlumniPortalState,
): void {
  initializeStore();
  const nextState = update(snapshot.state);
  let persistenceWarning = snapshot.persistenceWarning;
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(storageKey, JSON.stringify(nextState));
      persistenceWarning = "";
    } catch (error) {
      console.error("Unable to save Alumni workspace demo data in this browser tab.", error);
      persistenceWarning = "Changes are active for this tab but could not be saved for a refresh.";
    }
  }
  snapshot = { state: nextState, persistenceWarning };
  listeners.forEach((listener) => listener());
}

export function respondToAlumniRequest(requestId: string, status: "accepted" | "declined"): void {
  updateAlumniPortalState((current) => {
    const request = current.requests.find((item) => item.id === requestId);
    if (!request || request.status !== "pending") return current;

    const nextState: AlumniPortalState = {
      ...current,
      requests: current.requests.map((item) =>
        item.id === requestId ? { ...item, status } : item,
      ),
      activities: [
        {
          id: createAlumniDemoId("alumni-activity"),
          title:
            status === "accepted" ? "Mentorship request accepted" : "Mentorship request declined",
          detail:
            status === "accepted"
              ? `You’re meeting ${request.studentName} for a ${request.sessionType.toLowerCase()}.`
              : `You declined ${request.studentName}’s request. No message was sent.`,
          date: "Just now",
          tint: status === "accepted" ? "sage" : "yellow",
        },
        ...current.activities,
      ],
    };

    if (status === "accepted") {
      nextState.sessions = [
        ...current.sessions,
        {
          id: createAlumniDemoId("alumni-session"),
          studentId: request.studentId,
          studentName: request.studentName,
          initials: request.initials,
          sessionType: request.sessionType,
          scheduledAt: request.requestedFor,
          status: "upcoming",
        },
      ];
    }

    return nextState;
  });
}

export function updateAlumniSessionStatus(
  sessionId: string,
  status: "completed" | "cancelled",
): void {
  updateAlumniPortalState((current) => {
    const session = current.sessions.find((item) => item.id === sessionId);
    if (!session || session.status !== "upcoming") return current;

    return {
      ...current,
      sessions: current.sessions.map((item) =>
        item.id === sessionId ? { ...item, status } : item,
      ),
      activities: [
        {
          id: createAlumniDemoId("alumni-activity"),
          title: status === "completed" ? "Session completed" : "Session cancelled",
          detail:
            status === "completed"
              ? `You completed a ${session.sessionType.toLowerCase()} with ${session.studentName}.`
              : `Your session with ${session.studentName} was cancelled in the preview.`,
          date: "Just now",
          tint: status === "completed" ? "blue" : "yellow",
        },
        ...current.activities,
      ],
    };
  });
}

export function resetAlumniPortalState(): void {
  initialized = true;
  try {
    if (typeof window !== "undefined") window.sessionStorage.removeItem(storageKey);
    snapshot = { state: initialAlumniPortalState, persistenceWarning: "" };
  } catch (error) {
    console.error("Unable to clear Alumni workspace demo data from this browser tab.", error);
    snapshot = {
      state: initialAlumniPortalState,
      persistenceWarning:
        "Preview activity was cleared from memory but could not be removed from browser storage.",
    };
  }
  listeners.forEach((listener) => listener());
}

export function createAlumniDemoId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
