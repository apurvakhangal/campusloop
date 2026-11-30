import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bell,
  BriefcaseBusiness,
  Check,
  Clock3,
  ExternalLink,
  Filter,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  StudentDemoNotice,
  StudentPageHeading,
  StudentWorkspaceLayout,
} from "@/components/student/student-workspace-layout";
import { notifications, opportunities } from "@/lib/student-portal-data";
import { updateStudentPortalState, useStudentPortalState } from "@/lib/student-portal-state";

export function StudentApplicationsPage() {
  const { state } = useStudentPortalState();
  const [filter, setFilter] = useState("All");
  const applications = useMemo(
    () =>
      state.applications.filter((application) => filter === "All" || application.status === filter),
    [filter, state.applications],
  );
  const statuses = ["All", ...new Set(state.applications.map((application) => application.status))];

  return (
    <StudentWorkspaceLayout active="/student/applications">
      <StudentPageHeading
        eyebrow="Your placement journey"
        title="Keep every application in view."
        description="See what you’ve explored in this preview and the next step attached to each opportunity."
      />
      <StudentDemoNotice>
        Application records are saved only in this browser tab. Recruiter updates and placement
        decisions are not connected.
      </StudentDemoNotice>
      <section className="student-panel student-tracker-panel">
        <div className="student-section-heading">
          <div>
            <p className="student-eyebrow">Your dossier</p>
            <h2>
              {state.applications.length} tracked{" "}
              {state.applications.length === 1 ? "drive" : "drives"}
            </h2>
          </div>
          <label className="student-filter-select student-filter-select--compact">
            <Filter aria-hidden="true" />
            <span className="sr-only">Filter applications</span>
            <select onChange={(event) => setFilter(event.target.value)} value={filter}>
              {statuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </label>
        </div>
        {applications.length ? (
          <div className="student-tracker-list">
            {applications.map((application) => {
              const opportunity = opportunities.find(
                (item) => item.id === application.opportunityId,
              );
              if (!opportunity) return null;
              return (
                <article className="student-tracker-row" key={application.id}>
                  <span className={`student-company-mark is-${opportunity.tint}`}>
                    {opportunity.company.slice(0, 1)}
                  </span>
                  <div className="student-tracker-row__company">
                    <strong>{opportunity.company}</strong>
                    <span>{opportunity.role}</span>
                    <small>
                      Applied {application.appliedOn} · Updated {application.updatedOn}
                    </small>
                  </div>
                  <div className="student-tracker-row__stage">
                    <span className="student-status-pill">{application.status}</span>
                    <small>
                      <Clock3 aria-hidden="true" /> {application.stage}
                    </small>
                  </div>
                  <Link
                    className="student-text-link"
                    params={{ opportunityId: opportunity.id }}
                    to="/student/opportunities/$opportunityId"
                  >
                    Drive details <ArrowRight aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="student-empty-state">
            <BriefcaseBusiness aria-hidden="true" />
            <h3>
              {state.applications.length
                ? "No applications in this filter."
                : "Your tracker is ready when you are."}
            </h3>
            <p>
              When you apply to a drive in this preview, its status and next step will show up here.
            </p>
            <Button asChild className="campus-button campus-button--ink">
              <Link to="/student/opportunities">
                Explore placement drives <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        )}
      </section>
      <section className="student-journey-note">
        <span>
          <Check aria-hidden="true" />
        </span>
        <p>
          <strong>Keep it useful.</strong> Use the tracker to remember where you applied and what
          you want to prepare next.
        </p>
      </section>
    </StudentWorkspaceLayout>
  );
}

export function StudentNotificationsPage() {
  const { state } = useStudentPortalState();
  const unread = notifications.filter((item) => !state.readNotificationIds.includes(item.id));

  return (
    <StudentWorkspaceLayout active="/student/notifications">
      <StudentPageHeading
        eyebrow="Your campus, kept close"
        title="A little heads-up, right on time."
        description="Placement deadlines, application reminders, and community updates gathered in one place."
        action={
          unread.length ? (
            <Button
              className="campus-button campus-button--outline"
              onClick={() =>
                updateStudentPortalState((current) => ({
                  ...current,
                  readNotificationIds: [
                    ...new Set([
                      ...current.readNotificationIds,
                      ...notifications.map((item) => item.id),
                    ]),
                  ],
                }))
              }
              type="button"
            >
              Mark all as read <Check aria-hidden="true" />
            </Button>
          ) : undefined
        }
      />
      <StudentDemoNotice>
        These are sample CampusLoop updates. Marking them read changes only this tab’s preview.
      </StudentDemoNotice>
      <section className="student-panel student-notifications-panel">
        <div className="student-section-heading">
          <div>
            <p className="student-eyebrow">Your updates</p>
            <h2>{unread.length} unread</h2>
          </div>
          <Bell aria-hidden="true" />
        </div>
        <div className="student-notification-list">
          {notifications.map((notification) => {
            const isRead = state.readNotificationIds.includes(notification.id);
            return (
              <article
                className={`student-notification-row${isRead ? " is-read" : ""}`}
                key={notification.id}
              >
                <span className={`student-notification-row__dot${isRead ? " is-read" : ""}`} />
                <div className="student-notification-row__content">
                  <div>
                    <span className="student-notification-category">{notification.category}</span>
                    <time>{notification.date}</time>
                  </div>
                  <h3>{notification.title}</h3>
                  <p>{notification.body}</p>
                  <div className="student-notification-row__actions">
                    <Link
                      className="student-text-link"
                      onClick={() =>
                        updateStudentPortalState((current) => ({
                          ...current,
                          readNotificationIds: isRead
                            ? current.readNotificationIds
                            : [...current.readNotificationIds, notification.id],
                        }))
                      }
                      to={notification.href}
                    >
                      Open update <ExternalLink aria-hidden="true" />
                    </Link>
                    {!isRead ? (
                      <button
                        className="student-button-quiet"
                        onClick={() =>
                          updateStudentPortalState((current) => ({
                            ...current,
                            readNotificationIds: [...current.readNotificationIds, notification.id],
                          }))
                        }
                        type="button"
                      >
                        Mark read
                      </button>
                    ) : (
                      <span className="student-read-label">Read</span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </StudentWorkspaceLayout>
  );
}
