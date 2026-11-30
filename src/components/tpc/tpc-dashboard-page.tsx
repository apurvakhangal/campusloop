import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BellRing,
  BriefcaseBusiness,
  Building2,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Megaphone,
  UsersRound,
} from "lucide-react";

import { TpcWorkspaceLayout } from "@/components/tpc/tpc-workspace-layout";
import {
  formatTpcActivityDate,
  formatTpcDate,
  getTpcDashboardData,
  getTpcCompanyInitials,
  getTpcOverviewMetrics,
  type TpcDashboardData,
  type TpcSectionId,
} from "@/lib/tpc-portal-data";
import { useTpcPortalState } from "@/lib/tpc-portal-state";

const quickActions: {
  section: TpcSectionId;
  label: string;
  icon: typeof Building2;
  tint: "sage" | "pink" | "blue" | "yellow";
}[] = [
  { section: "companies", label: "Add company", icon: Building2, tint: "sage" },
  { section: "drives", label: "Create placement drive", icon: CalendarDays, tint: "pink" },
  { section: "applications", label: "View applications", icon: BriefcaseBusiness, tint: "blue" },
  { section: "announcements", label: "Publish announcement", icon: Megaphone, tint: "yellow" },
];

const metricConfig = [
  {
    key: "registeredStudents",
    label: "Registered students",
    detail: "Eligible for this cycle",
    icon: UsersRound,
    tint: "sage",
  },
  {
    key: "activeDrives",
    label: "Active placement drives",
    detail: "Recruitment in motion",
    icon: CalendarDays,
    tint: "pink",
  },
  {
    key: "placedStudents",
    label: "Students placed",
    detail: "Offers recorded this cycle",
    icon: CheckCircle2,
    tint: "blue",
  },
  {
    key: "shortlistedStudents",
    label: "Students shortlisted",
    detail: "Across active processes",
    icon: ClipboardCheck,
    tint: "yellow",
  },
  {
    key: "applicationsInProgress",
    label: "Applications in progress",
    detail: "Awaiting the next round",
    icon: FileText,
    tint: "sage",
  },
  {
    key: "participatingCompanies",
    label: "Companies participating",
    detail: "Partners in this cycle",
    icon: Building2,
    tint: "pink",
  },
] as const;

export function TpcDashboardPage({ data: dataOverride }: { data?: TpcDashboardData } = {}) {
  const { state, persistenceWarning } = useTpcPortalState();
  const data = getTpcDashboardData(dataOverride ?? state);
  const { coordinator } = data;
  const metrics = getTpcOverviewMetrics(data);
  const drives = data.drives.filter((drive) => drive.status === "active");
  const deadlines = [...data.deadlines].sort((left, right) => left.date.localeCompare(right.date));
  const activities = [...data.activities].sort((left, right) =>
    right.occurredAt.localeCompare(left.occurredAt),
  );

  return (
    <TpcWorkspaceLayout active="overview">
      {persistenceWarning ? (
        <p className="student-storage-warning" role="status">
          {persistenceWarning}
        </p>
      ) : null}
      <p className="student-demo-notice">
        <span aria-hidden="true">✦</span> Demo preview · Updates are saved only in this browser tab.
      </p>
      <section className="tpc-welcome">
        <div className="tpc-welcome__copy">
          <p className="student-eyebrow">Campus hiring, thoughtfully coordinated</p>
          <h1>Welcome back, {coordinator.name.split(" ")[0]}.</h1>
          <p className="tpc-welcome__role">{coordinator.role}</p>
          <p className="tpc-welcome__message">{coordinator.welcomeMessage}</p>
        </div>
        <div className="tpc-cycle-stamp">
          <span className="tpc-cycle-stamp__icon">
            <CalendarClock aria-hidden="true" />
          </span>
          <span className="student-eyebrow">Current cycle</span>
          <strong>{coordinator.academicCycle}</strong>
          <small>Placement operations overview</small>
        </div>
      </section>

      <section aria-label="TPC quick actions" className="tpc-quick-actions">
        {quickActions.map(({ section, label, icon: Icon, tint }) => (
          <Link
            className={`tpc-quick-action is-${tint}`}
            key={section}
            params={{ section }}
            to="/tpc/$section"
          >
            <Icon aria-hidden="true" />
            <span>{label}</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        ))}
      </section>

      <section aria-label="Placement overview metrics" className="student-stat-grid tpc-stat-grid">
        {metricConfig.map(({ key, label, detail, icon: Icon, tint }) => (
          <article
            aria-label={`${label}: ${metrics[key]}`}
            className={`student-stat-card student-stat-card--${tint}`}
            key={key}
            role="group"
          >
            <span className="student-stat-card__icon">
              <Icon aria-hidden="true" />
            </span>
            <span className="student-stat-card__label">{label}</span>
            <strong>{metrics[key].toLocaleString("en-IN")}</strong>
            <small>{detail}</small>
          </article>
        ))}
      </section>

      <div className="tpc-dashboard-grid">
        <section aria-labelledby="tpc-drives-title" className="student-panel tpc-panel">
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">What’s moving right now</p>
              <h2 id="tpc-drives-title">Active placement drives</h2>
            </div>
            <span className="tpc-section-count">{drives.length} active</span>
          </div>
          {drives.length ? (
            <div className="tpc-drive-list">
              {drives.map((drive) => (
                <article className="tpc-drive-row" key={drive.id}>
                  <span className="tpc-company-mark">{getTpcCompanyInitials(drive.company)}</span>
                  <div className="tpc-drive-row__role">
                    <span>{drive.company}</span>
                    <h3>{drive.role}</h3>
                    <small>{drive.recruitmentStage}</small>
                  </div>
                  <div className="tpc-drive-row__counts">
                    <strong>{drive.registeredApplicantCount}</strong>
                    <span>
                      applicants registered
                      <br />
                      of {drive.eligibleStudentCount} eligible
                    </span>
                  </div>
                  <div className="tpc-drive-row__deadline">
                    <span>Apply by</span>
                    <time dateTime={drive.deadline}>{formatTpcDate(drive.deadline)}</time>
                    <span className="tpc-status-pill">Active</span>
                  </div>
                  <Link
                    aria-label={`View ${drive.company} drive details`}
                    className="student-icon-button tpc-drive-row__link"
                    params={{ section: "drives" }}
                    to="/tpc/$section"
                  >
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="student-empty-inline">
              <BriefcaseBusiness aria-hidden="true" />
              <p>
                No active placement drives. New drives will appear here once they are published.
              </p>
            </div>
          )}
        </section>

        <section aria-labelledby="tpc-deadlines-title" className="student-panel tpc-panel">
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">The next few milestones</p>
              <h2 id="tpc-deadlines-title">Upcoming deadlines</h2>
            </div>
            <CalendarDays aria-hidden="true" />
          </div>
          {deadlines.length ? (
            <ul className="tpc-deadline-list">
              {deadlines.map((deadline) => (
                <li className="tpc-deadline" key={deadline.id}>
                  <time className="tpc-deadline__date" dateTime={deadline.date}>
                    {formatTpcDate(deadline.date)}
                  </time>
                  <span className="tpc-deadline__copy">
                    <strong>{deadline.title}</strong>
                    <small>
                      {deadline.kind} · {deadline.company}
                    </small>
                  </span>
                  <Link
                    aria-label={`Review ${deadline.title}`}
                    className="tpc-deadline__link"
                    params={{ section: deadline.section }}
                    to="/tpc/$section"
                  >
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="student-empty-inline">
              <CalendarDays aria-hidden="true" />
              <p>No upcoming deadlines. Key placement milestones will appear here.</p>
            </div>
          )}
        </section>
      </div>

      <div className="tpc-dashboard-grid tpc-dashboard-grid--lower">
        <section aria-labelledby="tpc-activity-title" className="student-panel tpc-panel">
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">A steady rhythm of progress</p>
              <h2 id="tpc-activity-title">Recent placement activity</h2>
            </div>
            <BellRing aria-hidden="true" />
          </div>
          {activities.length ? (
            <ul className="tpc-activity-list">
              {activities.map((activity) => (
                <li className="tpc-activity" key={activity.id}>
                  <span className={`tpc-activity__mark is-${activity.tint}`} aria-hidden="true" />
                  <span className="tpc-activity__copy">
                    <strong>{activity.title}</strong>
                    <small>{activity.detail}</small>
                  </span>
                  <time dateTime={activity.occurredAt}>
                    {formatTpcActivityDate(activity.occurredAt)}
                  </time>
                </li>
              ))}
            </ul>
          ) : (
            <div className="student-empty-inline">
              <BellRing aria-hidden="true" />
              <p>No recent placement activity to show.</p>
            </div>
          )}
        </section>

        <section aria-labelledby="tpc-tasks-title" className="student-panel tpc-panel">
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">A few things to keep things moving</p>
              <h2 id="tpc-tasks-title">Pending tasks</h2>
            </div>
            <ClipboardCheck aria-hidden="true" />
          </div>
          {data.tasks.length ? (
            <ul className="tpc-task-list">
              {data.tasks.map((task) => (
                <li className={`tpc-task is-${task.tint}`} key={task.id}>
                  <Link params={{ section: task.section }} to="/tpc/$section">
                    <span className="tpc-task__copy">
                      <strong>{task.title}</strong>
                      <small>{task.detail}</small>
                    </span>
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="student-empty-inline">
              <CheckCircle2 aria-hidden="true" />
              <p>No pending tasks. Your placement operations are up to date.</p>
            </div>
          )}
        </section>
      </div>
    </TpcWorkspaceLayout>
  );
}
