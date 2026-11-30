import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  MessageCircle,
  UserRound,
  UsersRound,
} from "lucide-react";

import { AlumniWorkspaceLayout } from "@/components/alumni/alumni-workspace-layout";
import { AlumniRequestCard } from "@/components/alumni/alumni-request-card";
import {
  getAlumniAvailabilitySummary,
  getAlumniDashboardMetrics,
  getAlumniInitials,
  getAlumniProfileCompletion,
} from "@/lib/alumni-portal-data";
import { formatAlumniDate } from "@/lib/alumni-formatting";
import { useAlumniPortalState } from "@/lib/alumni-portal-state";

export function AlumniDashboardPage() {
  const { state, persistenceWarning } = useAlumniPortalState();
  const profile = state.profile;
  const profileCompletion = getAlumniProfileCompletion(profile);
  const availability = getAlumniAvailabilitySummary(state.availability);
  const initials = getAlumniInitials(profile.name);
  const metrics = getAlumniDashboardMetrics(state);
  const upcomingSessions = state.sessions
    .filter((session) => session.status === "upcoming")
    .sort(
      (left, right) => new Date(left.scheduledAt).getTime() - new Date(right.scheduledAt).getTime(),
    );
  const metricCards = [
    {
      label: "Pending requests",
      value: metrics.pendingRequests,
      detail: "Waiting for your reply",
      icon: MessageCircle,
      tint: "pink",
    },
    {
      label: "Upcoming sessions",
      value: metrics.upcomingSessions,
      detail: "Conversations on your calendar",
      icon: CalendarDays,
      tint: "sage",
    },
    {
      label: "Completed sessions",
      value: metrics.completedSessions,
      detail: "Time spent sharing what you know",
      icon: Check,
      tint: "blue",
    },
    {
      label: "Students mentored",
      value: metrics.studentsMentored,
      detail: "Students you’ve met with",
      icon: UsersRound,
      tint: "yellow",
    },
  ] as const;

  return (
    <AlumniWorkspaceLayout active="overview">
      {persistenceWarning ? (
        <p className="student-storage-warning" role="status">
          {persistenceWarning}
        </p>
      ) : null}
      <section className="alumni-welcome student-dashboard-hero">
        <div className="student-dashboard-hero__copy alumni-welcome__copy">
          <p className="student-eyebrow">A little guidance goes a long way</p>
          <h1>Welcome back, {profile.name.split(" ")[0]}.</h1>
          <p className="alumni-welcome__role">
            {profile.designation} at <strong>{profile.company}</strong>
          </p>
          <p>
            Your experience can make the next step feel a little less daunting. Here’s what’s
            happening in your mentoring space.
          </p>
        </div>
        <div className="alumni-welcome__profile">
          <span className="alumni-welcome__avatar">{initials}</span>
          <span className="student-eyebrow">Your profile</span>
          <strong>{profileCompletion}%</strong>
          <small>complete</small>
          <div
            aria-label={`Profile ${profileCompletion}% complete`}
            className="alumni-progress"
            role="progressbar"
            aria-valuenow={profileCompletion}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <span style={{ width: `${profileCompletion}%` }} />
          </div>
          <Link
            className="student-inline-link"
            params={{ section: "profile" }}
            to="/alumni/$section"
          >
            Edit profile <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section aria-label="Mentorship overview" className="student-stat-grid alumni-stat-grid">
        {metricCards.map(({ label, value, detail, icon: Icon, tint }) => (
          <article
            aria-label={`${label}: ${value}`}
            className={`student-stat-card student-stat-card--${tint}`}
            key={label}
            role="group"
          >
            <span className="student-stat-card__icon">
              <Icon aria-hidden="true" />
            </span>
            <span className="student-stat-card__label">{label}</span>
            <strong>{value}</strong>
            <small>{detail}</small>
          </article>
        ))}
      </section>

      <div className="alumni-dashboard-grid">
        <section
          aria-labelledby="alumni-requests-title"
          className="student-panel alumni-panel"
          id="requests"
        >
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">A new connection starts here</p>
              <h2 id="alumni-requests-title">Mentorship requests</h2>
            </div>
            <span className="alumni-section-count">{metrics.pendingRequests} waiting</span>
          </div>
          {state.requests.length ? (
            <div className="alumni-request-list">
              {state.requests.map((request) => (
                <AlumniRequestCard key={request.id} request={request} />
              ))}
            </div>
          ) : (
            <div className="student-empty-inline alumni-empty-inline">
              <MessageCircle aria-hidden="true" />
              <p>No mentorship requests just yet. New requests will appear here.</p>
            </div>
          )}
        </section>

        <div className="alumni-side-column">
          <section aria-labelledby="alumni-sessions-title" className="student-panel alumni-panel">
            <div className="student-section-heading">
              <div>
                <p className="student-eyebrow">Make space for a good conversation</p>
                <h2 id="alumni-sessions-title">Upcoming sessions</h2>
              </div>
              <CalendarDays aria-hidden="true" />
            </div>
            {upcomingSessions.length ? (
              <div className="alumni-session-list">
                {upcomingSessions.map((session) => (
                  <article className="alumni-session" key={session.id}>
                    <span className="student-mentor-avatar student-mentor-avatar--small">
                      {session.initials}
                    </span>
                    <div className="alumni-session__copy">
                      <strong>{session.studentName}</strong>
                      <span>{session.sessionType}</span>
                      <small>
                        {formatAlumniDate(session.scheduledAt, {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}
                        {" · "}
                        {formatAlumniDate(session.scheduledAt, {
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                      </small>
                    </div>
                    <span className="student-status-pill alumni-session__status">Confirmed</span>
                    <Link
                      aria-label={`View booking with ${session.studentName}`}
                      className="student-icon-button alumni-session__action"
                      params={{ section: "bookings" }}
                      to="/alumni/$section"
                    >
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <div className="student-empty-inline alumni-empty-inline">
                <CalendarDays aria-hidden="true" />
                <p>No upcoming sessions. Accepted mentorship requests will show up here.</p>
              </div>
            )}
          </section>

          <section aria-labelledby="alumni-availability-title" className="alumni-availability">
            <div className="alumni-availability__icon">
              <Clock3 aria-hidden="true" />
            </div>
            <div>
              <p className="student-eyebrow">Your availability</p>
              <h2 id="alumni-availability-title">{availability.label}</h2>
              <p>{availability.detail}</p>
            </div>
            <Link
              className="student-text-link"
              params={{ section: "availability" }}
              to="/alumni/$section"
            >
              Manage <ArrowRight aria-hidden="true" />
            </Link>
          </section>
        </div>
      </div>

      <div className="alumni-dashboard-grid alumni-dashboard-grid--lower">
        <section aria-labelledby="alumni-activity-title" className="student-panel alumni-panel">
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">Small moments, real momentum</p>
              <h2 id="alumni-activity-title">Recent activity</h2>
            </div>
            <Clock3 aria-hidden="true" />
          </div>
          <ul className="alumni-activity-list">
            {state.activities.slice(0, 4).map((activity) => (
              <li className="alumni-activity" key={activity.id}>
                <span className={`alumni-activity__mark is-${activity.tint}`} aria-hidden="true" />
                <span className="alumni-activity__copy">
                  <strong>{activity.title}</strong>
                  <small>{activity.detail}</small>
                </span>
                <time>{activity.date}</time>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="alumni-quick-actions-title"
          className="student-panel alumni-panel"
        >
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">A few useful next steps</p>
              <h2 id="alumni-quick-actions-title">Quick actions</h2>
            </div>
            <ArrowRight aria-hidden="true" />
          </div>
          <div className="alumni-quick-actions">
            <Link params={{ section: "profile" }} to="/alumni/$section">
              <UserRound aria-hidden="true" />
              <span>
                <strong>Edit profile</strong>
                <small>Keep your experience up to date</small>
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link params={{ section: "availability" }} to="/alumni/$section">
              <CalendarDays aria-hidden="true" />
              <span>
                <strong>Manage availability</strong>
                <small>Choose when students can meet you</small>
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link params={{ section: "mentorship-requests" }} to="/alumni/$section">
              <MessageCircle aria-hidden="true" />
              <span>
                <strong>View requests</strong>
                <small>{metrics.pendingRequests} waiting for a reply</small>
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link params={{ section: "experiences" }} to="/alumni/$section">
              <UsersRound aria-hidden="true" />
              <span>
                <strong>Share interview experience</strong>
                <small>Help students know what to expect</small>
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </AlumniWorkspaceLayout>
  );
}
