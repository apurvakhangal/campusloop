import { useSyncExternalStore } from "react";

import {
  tpcDashboardData,
  type TpcActivity,
  type TpcDashboardData,
  type TpcPortalState,
} from "@/lib/tpc-portal-data";

export type TpcPortalSnapshot = {
  state: TpcPortalState;
  persistenceWarning: string;
};

const storageKey = "campusloop.tpc-portal.demo";
let snapshot: TpcPortalSnapshot = { state: tpcDashboardData, persistenceWarning: "" };
const serverSnapshot: TpcPortalSnapshot = {
  state: tpcDashboardData,
  persistenceWarning: "",
};
let initialized = false;
const listeners = new Set<() => void>();

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object";
}

function isTpcPortalState(value: unknown): value is TpcPortalState {
  if (!isRecord(value)) return false;
  const state = value as Partial<TpcDashboardData>;
  const arrayFields = [
    "companies",
    "drives",
    "applications",
    "rounds",
    "announcements",
    "interviewExperiences",
    "recruiterForms",
    "complianceItems",
    "placedStudentIds",
    "deadlines",
    "activities",
    "tasks",
  ] as const;
  return (
    isRecord(state.coordinator) &&
    typeof state.coordinator.name === "string" &&
    isRecord(state.studentSummary) &&
    typeof state.studentSummary.registeredStudents === "number" &&
    arrayFields.every((field) => Array.isArray(state[field]))
  );
}

function initializeStore(): void {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  try {
    const raw = window.sessionStorage.getItem(storageKey);
    if (!raw) return;
    const parsed: unknown = JSON.parse(raw);
    if (!isTpcPortalState(parsed)) {
      console.error("The TPC workspace demo data in this browser tab has an invalid shape.");
      window.sessionStorage.removeItem(storageKey);
      return;
    }
    snapshot = { state: parsed, persistenceWarning: "" };
  } catch (error) {
    console.error("Unable to read TPC workspace demo data from this browser tab.", error);
    snapshot = {
      state: tpcDashboardData,
      persistenceWarning:
        "This browser tab cannot read saved placement-cell changes. Changes may not persist after refresh.",
    };
  }
}

function getSnapshot(): TpcPortalSnapshot {
  initializeStore();
  return snapshot;
}

function getServerSnapshot(): TpcPortalSnapshot {
  return serverSnapshot;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useTpcPortalState(): TpcPortalSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function updateTpcPortalState(update: (current: TpcPortalState) => TpcPortalState): void {
  initializeStore();
  const nextState = update(snapshot.state);
  let persistenceWarning = snapshot.persistenceWarning;
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(storageKey, JSON.stringify(nextState));
      persistenceWarning = "";
    } catch (error) {
      console.error("Unable to save TPC workspace demo data in this browser tab.", error);
      persistenceWarning = "Changes are active for this tab but could not be saved for a refresh.";
    }
  }
  snapshot = { state: nextState, persistenceWarning };
  listeners.forEach((listener) => listener());
}

export function resetTpcPortalState(): void {
  initializeStore();
  try {
    if (typeof window !== "undefined") window.sessionStorage.removeItem(storageKey);
    snapshot = { state: tpcDashboardData, persistenceWarning: "" };
  } catch (error) {
    console.error("Unable to clear TPC workspace demo data from this browser tab.", error);
    snapshot = {
      state: tpcDashboardData,
      persistenceWarning:
        "Preview activity was cleared from memory but could not be removed from browser storage.",
    };
  }
  listeners.forEach((listener) => listener());
}

export function createTpcDemoId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createTpcActivity(
  title: string,
  detail: string,
  tint: TpcActivity["tint"] = "sage",
): TpcActivity {
  return {
    id: createTpcDemoId("tpc-activity"),
    title,
    detail,
    occurredAt: new Date().toISOString(),
    tint,
  };
}
