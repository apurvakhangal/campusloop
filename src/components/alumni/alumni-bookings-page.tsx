import { useMemo, useState } from "react";
import { CalendarDays, Check, Clock3, X } from "lucide-react";

import { AlumniWorkspaceLayout } from "@/components/alumni/alumni-workspace-layout";
import { Button } from "@/components/ui/button";
import {
  StudentDemoNotice,
  StudentPageHeading,
} from "@/components/student/student-workspace-layout";
import { formatAlumniDate } from "@/lib/alumni-formatting";
import { updateAlumniSessionStatus, useAlumniPortalState } from "@/lib/alumni-portal-state";

const bookingFilters = ["upcoming", "completed", "cancelled"] as const;
type BookingFilter = (typeof bookingFilters)[number];

export function AlumniBookingsPage() {
  const { state } = useAlumniPortalState();
  const [filter, setFilter] = useState<BookingFilter>("upcoming");
  const sessions = useMemo(
    () =>
      state.sessions
        .filter((session) => session.status === filter)
        .sort(
          (left, right) =>
            new Date(left.scheduledAt).getTime() - new Date(right.scheduledAt).getTime(),
        ),
    [filter, state.sessions],
  );

  return (
    <AlumniWorkspaceLayout active="bookings">
      <StudentPageHeading
        eyebrow="Keep every mentoring conversation in view"
        title="Your bookings."
        description="Review upcoming sessions and keep a record of the conversations you’ve already had."
      />
      <StudentDemoNotice>
        Booking updates are local preview actions. No calendar invitation or message is sent.
      </StudentDemoNotice>
      <section aria-label="Booking status filters" className="alumni-booking-filters">
        {bookingFilters.map((status) => {
          const count = state.sessions.filter((session) => session.status === status).length;
          return (
            <button
              aria-pressed={filter === status}
              className={`alumni-filter-button${filter === status ? " is-active" : ""}`}
              key={status}
              onClick={() => setFilter(status)}
              type="button"
            >
              {status.charAt(0).toUpperCase()}
              {status.slice(1)} <span>{count}</span>
            </button>
          );
        })}
      </section>
      {sessions.length ? (
        <section aria-label={`${filter} sessions`} className="alumni-booking-list">
          {sessions.map((session) => (
            <article
              aria-label={`${session.sessionType} with ${session.studentName}`}
              className="student-panel alumni-booking-card"
              key={session.id}
            >
              <span className="student-mentor-avatar">{session.initials}</span>
              <div className="alumni-booking-card__main">
                <p className="student-eyebrow">{session.sessionType}</p>
                <h2>{session.studentName}</h2>
                <p>
                  <CalendarDays aria-hidden="true" />
                  {formatAlumniDate(session.scheduledAt, {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                  <span aria-hidden="true"> · </span>
                  {formatAlumniDate(session.scheduledAt, {
                    hour: "numeric",
                    minute: "2-digit",
                  })}
                </p>
              </div>
              <span className={`student-status-pill alumni-booking-status is-${session.status}`}>
                {session.status}
              </span>
              {session.status === "upcoming" ? (
                <div className="alumni-booking-card__actions">
                  <Button
                    className="campus-button campus-button--ink"
                    onClick={() => updateAlumniSessionStatus(session.id, "completed")}
                    type="button"
                  >
                    Mark completed <Check aria-hidden="true" />
                  </Button>
                  <Button
                    aria-label={`Cancel session with ${session.studentName}`}
                    className="campus-button campus-button--outline"
                    onClick={() => updateAlumniSessionStatus(session.id, "cancelled")}
                    type="button"
                  >
                    Cancel <X aria-hidden="true" />
                  </Button>
                </div>
              ) : (
                <span className="alumni-booking-card__footnote">
                  <Clock3 aria-hidden="true" />
                  {session.status === "completed"
                    ? "Thank you for sharing your time."
                    : "This session is no longer scheduled."}
                </span>
              )}
            </article>
          ))}
        </section>
      ) : (
        <section className="student-panel student-empty-state alumni-page-empty">
          <CalendarDays aria-hidden="true" />
          <h2>No {filter} sessions.</h2>
          <p>
            {filter === "upcoming"
              ? "Accept a mentorship request to add a session to your schedule."
              : "Session history will appear here as you meet with students."}
          </p>
        </section>
      )}
    </AlumniWorkspaceLayout>
  );
}
