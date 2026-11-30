import { useSyncExternalStore } from "react";

import type { StudentApplication } from "@/lib/student-portal-data";

export type StudentMentorshipRequest = {
  id: string;
  mentorId: string;
  message: string;
  status: "Awaiting response";
  createdOn: string;
};

export type StudentMockInterviewBooking = {
  id: string;
  mentorId: string;
  date: string;
  time: string;
  focus: string;
  status: "Requested";
};

export type StudentExperienceSubmission = {
  id: string;
  company: string;
  role: string;
  year: string;
  rounds: string;
  learning: string;
  status: "Saved in this tab";
};

export type StudentCommunityPost = {
  id: string;
  groupId: string;
  text: string;
  createdOn: string;
};

export type StudentPortalState = {
  applications: StudentApplication[];
  bookmarkedOpportunityIds: string[];
  readNotificationIds: string[];
  savedDebriefIds: string[];
  mentorshipRequests: StudentMentorshipRequest[];
  bookings: StudentMockInterviewBooking[];
  joinedGroupIds: string[];
  savedResourceIds: string[];
  submittedExperiences: StudentExperienceSubmission[];
  communityPosts: StudentCommunityPost[];
};

export type StudentPortalSnapshot = {
  state: StudentPortalState;
  persistenceWarning: string;
};

const storageKey = "campusloop.student-portal.demo";
const emptyState: StudentPortalState = {
  applications: [],
  bookmarkedOpportunityIds: [],
  readNotificationIds: [],
  savedDebriefIds: [],
  mentorshipRequests: [],
  bookings: [],
  joinedGroupIds: [],
  savedResourceIds: [],
  submittedExperiences: [],
  communityPosts: [],
};

let snapshot: StudentPortalSnapshot = { state: emptyState, persistenceWarning: "" };
const serverSnapshot: StudentPortalSnapshot = { state: emptyState, persistenceWarning: "" };
let initialized = false;
const listeners = new Set<() => void>();

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function isStudentPortalState(value: unknown): value is StudentPortalState {
  if (!value || typeof value !== "object") return false;
  const state = value as Partial<StudentPortalState>;
  return (
    Array.isArray(state.applications) &&
    state.applications.every(
      (item) =>
        Boolean(item) &&
        typeof item.id === "string" &&
        typeof item.opportunityId === "string" &&
        typeof item.status === "string" &&
        typeof item.stage === "string" &&
        typeof item.appliedOn === "string" &&
        typeof item.updatedOn === "string",
    ) &&
    isStringArray(state.bookmarkedOpportunityIds) &&
    isStringArray(state.readNotificationIds) &&
    isStringArray(state.savedDebriefIds) &&
    Array.isArray(state.mentorshipRequests) &&
    Array.isArray(state.bookings) &&
    isStringArray(state.joinedGroupIds) &&
    isStringArray(state.savedResourceIds) &&
    Array.isArray(state.submittedExperiences) &&
    Array.isArray(state.communityPosts)
  );
}

function initializeStore(): void {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  try {
    const raw = window.sessionStorage.getItem(storageKey);
    if (!raw) return;
    const value: unknown = JSON.parse(raw);
    if (!isStudentPortalState(value)) {
      console.error("The student workspace demo data in this browser tab has an invalid shape.");
      window.sessionStorage.removeItem(storageKey);
      return;
    }
    snapshot = { state: value, persistenceWarning: "" };
  } catch (error) {
    console.error("Unable to read student workspace demo data from this browser tab.", error);
    snapshot = {
      state: emptyState,
      persistenceWarning:
        "This browser tab cannot read saved demo changes. Changes may not persist after refresh.",
    };
  }
}

function getSnapshot(): StudentPortalSnapshot {
  initializeStore();
  return snapshot;
}

function getServerSnapshot(): StudentPortalSnapshot {
  return serverSnapshot;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useStudentPortalState(): StudentPortalSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function updateStudentPortalState(
  update: (current: StudentPortalState) => StudentPortalState,
): void {
  initializeStore();
  const nextState = update(snapshot.state);
  let persistenceWarning = snapshot.persistenceWarning;
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(storageKey, JSON.stringify(nextState));
      persistenceWarning = "";
    } catch (error) {
      console.error("Unable to save student workspace demo data in this browser tab.", error);
      persistenceWarning = "Changes are active for this tab but could not be saved for a refresh.";
    }
  }
  snapshot = { state: nextState, persistenceWarning };
  listeners.forEach((listener) => listener());
}

export function resetStudentPortalState(): void {
  initializeStore();
  try {
    if (typeof window !== "undefined") window.sessionStorage.removeItem(storageKey);
    snapshot = { state: emptyState, persistenceWarning: "" };
  } catch (error) {
    console.error("Unable to clear student workspace demo data from this browser tab.", error);
    snapshot = {
      state: emptyState,
      persistenceWarning:
        "Preview activity was cleared from memory but could not be removed from browser storage.",
    };
  }
  listeners.forEach((listener) => listener());
}

export function createDemoId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
