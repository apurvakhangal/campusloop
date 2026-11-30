import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bell,
  Bookmark,
  BookOpenCheck,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Compass,
  MessageCircle,
  Sparkles,
  UsersRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  StudentDemoNotice,
  StudentPageHeading,
  StudentWorkspaceLayout,
} from "@/components/student/student-workspace-layout";
import { useStudentOnboardingProfile } from "@/hooks/use-student-onboarding-profile";
import { notifications, opportunities } from "@/lib/student-portal-data";
import {
  formatDashboardDate,
  formatOpportunityDeadline,
  getNextOpportunityDeadline,
  getRecommendedOpportunities,
} from "@/lib/student-dashboard";
import { useStudentPortalState } from "@/lib/student-portal-state";

export function StudentDashboardPage() {
  const { state } = useStudentPortalState();
  const profile = useStudentOnboardingProfile();
  const firstName = profile?.fullName.split(" ")[0] || "there";
  const today = new Date();
  const dashboardDate = formatDashboardDate(today);
  const unreadCount = notifications.filter(
    (notification) => !state.readNotificationIds.includes(notification.id),
  ).length;
  const nextDeadline = getNextOpportunityDeadline(
    today,
    state.applications.map((application) => application.opportunityId),
  );
  const matchedOpportunities = getRecommendedOpportunities(profile?.careerTracks ?? []);

  return (
    <StudentWorkspaceLayout active="/student/dashboard">
      <StudentPageHeading
        eyebrow={`${dashboardDate} · Your campus, in one loop`}
        title={`Good to see you, ${firstName}.`}
        description="A clear view of your next move, the people who can help, and what’s happening on campus."
        action={
          <Button asChild className="campus-button campus-button--ink" size="lg">
            <Link to="/student/opportunities">
              Explore placement drives <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        }
      />
      <StudentDemoNotice>
        Preview workspace with sample placement information. Your activity is saved in this browser
        tab; no applications are sent to employers.
      </StudentDemoNotice>

      <section className="student-dashboard-hero" aria-label="Placement journey overview">
        <div className="student-dashboard-hero__copy">
          <span className="student-dashboard-hero__label">
            <Sparkles aria-hidden="true" /> Your placement journey
          </span>
          <h2>One small step can move the whole loop forward.</h2>
          <p>
            {profile?.university
              ? `${profile.university} · Class of ${profile.graduationYear || "your graduating year"}`
              : "Complete your student profile to make these opportunities feel more like yours."}
          </p>
          <Button asChild className="campus-button campus-button--outline">
            <Link to={profile ? "/student/profile" : "/signup"}>
              {profile ? "Review your profile" : "Set up your profile"}{" "}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div className="student-dashboard-hero__art" aria-hidden="true">
          <span className="student-dashboard-orbit student-dashboard-orbit--one" />
          <span className="student-dashboard-orbit student-dashboard-orbit--two" />
          <span className="student-dashboard-hero__note">you’ve got this!</span>
          <div className="student-dashboard-hero__sticker">
            <span>01</span>
            <strong>Discover</strong>
            <small>what’s next</small>
          </div>
          <div className="student-dashboard-hero__sticker student-dashboard-hero__sticker--second">
            <span>02</span>
            <strong>Prepare</strong>
            <small>together</small>
          </div>
        </div>
      </section>

      <section className="student-stat-grid" aria-label="Your placement snapshot">
        <article className="student-stat-card student-stat-card--sage">
          <span className="student-stat-card__icon">
            <BriefcaseBusiness aria-hidden="true" />
          </span>
          <span className="student-stat-card__label">Applications</span>
          <strong>{state.applications.length}</strong>
          <small>
            {state.applications.length ? "Tracked in this preview" : "Your next step starts here"}
          </small>
        </article>
        <article className="student-stat-card student-stat-card--pink">
          <span className="student-stat-card__icon">
            <Bookmark aria-hidden="true" />
          </span>
          <span className="student-stat-card__label">Saved drives</span>
          <strong>{state.bookmarkedOpportunityIds.length}</strong>
          <small>Keep interesting roles close</small>
        </article>
        <article className="student-stat-card student-stat-card--blue">
          <span className="student-stat-card__icon">
            <Bell aria-hidden="true" />
          </span>
          <span className="student-stat-card__label">New updates</span>
          <strong>{unreadCount}</strong>
          <small>Announcements and reminders</small>
        </article>
        <article className="student-stat-card student-stat-card--yellow">
          <span className="student-stat-card__icon">
            <CalendarDays aria-hidden="true" />
          </span>
          <span className="student-stat-card__label">Next deadline</span>
          <strong>
            {nextDeadline ? formatOpportunityDeadline(nextDeadline.deadline, false) : "All clear"}
          </strong>
          <small>{nextDeadline?.company || "Explore the latest drives"}</small>
        </article>
      </section>

      <div className="student-dashboard-columns">
        <section className="student-panel student-dashboard-applications">
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">Keep your momentum</p>
              <h2>Application tracker</h2>
            </div>
            <Link className="student-text-link" to="/student/applications">
              View all <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          {state.applications.length ? (
            <div className="student-application-list">
              {state.applications.slice(0, 3).map((application) => {
                const opportunity = opportunities.find(
                  (item) => item.id === application.opportunityId,
                );
                if (!opportunity) return null;
                return (
                  <article className="student-application-row" key={application.id}>
                    <span className={`student-company-mark is-${opportunity.tint}`}>
                      {opportunity.company.slice(0, 1)}
                    </span>
                    <span className="student-application-row__main">
                      <strong>{opportunity.company}</strong>
                      <small>{opportunity.role}</small>
                    </span>
                    <span className="student-status-pill">{application.status}</span>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="student-empty-state">
              <Compass aria-hidden="true" />
              <h3>Your next application starts with a good fit.</h3>
              <p>
                Explore current drives, check eligibility, and keep each next step in one place.
              </p>
              <Button asChild className="campus-button campus-button--ink">
                <Link to="/student/opportunities">
                  Browse opportunities <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          )}
        </section>

        <section className="student-panel student-dashboard-next">
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">A helpful nudge</p>
              <h2>Coming up</h2>
            </div>
            <Clock3 aria-hidden="true" />
          </div>
          {nextDeadline ? (
            <Link
              className="student-deadline-card"
              to="/student/opportunities/$opportunityId"
              params={{ opportunityId: nextDeadline.id }}
            >
              <span className="student-deadline-card__date">
                {formatOpportunityDeadline(nextDeadline.deadline)}
              </span>
              <strong>{nextDeadline.company}</strong>
              <span>{nextDeadline.role}</span>
              <span className="student-text-link">
                Review drive <ArrowRight aria-hidden="true" />
              </span>
            </Link>
          ) : (
            <p className="student-muted-copy">You’re up to date on the drives in this preview.</p>
          )}
          <Link className="student-update-link" to="/student/notifications">
            <span className="student-update-link__icon">
              <CheckCircle2 aria-hidden="true" />
            </span>
            <span>
              <strong>{unreadCount} updates to review</strong>
              <small>Deadlines, applications, and campus notes</small>
            </span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </section>
      </div>

      <section className="student-panel student-dashboard-opportunities">
        <div className="student-section-heading">
          <div>
            <p className="student-eyebrow">A good place to begin</p>
            <h2>Opportunities to explore</h2>
          </div>
          <Link className="student-text-link" to="/student/opportunities">
            See all drives <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="student-opportunity-preview-grid">
          {matchedOpportunities.slice(0, 3).map((opportunity) => (
            <article
              className={`student-opportunity-preview is-${opportunity.tint}`}
              key={opportunity.id}
            >
              <span className="student-opportunity-preview__company">{opportunity.company}</span>
              <h3>{opportunity.role}</h3>
              <p>{opportunity.summary}</p>
              <div className="student-opportunity-preview__meta">
                <span>{opportunity.compensation}</span>
                <span>{opportunity.workMode}</span>
              </div>
              <Link
                className="student-text-link"
                to="/student/opportunities/$opportunityId"
                params={{ opportunityId: opportunity.id }}
              >
                View opportunity <ArrowRight aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="student-dashboard-quick-links" aria-label="Continue your journey">
        <Link to="/student/interview-debriefs">
          <BookOpenCheck aria-hidden="true" />
          <span>
            <strong>Prepare with real stories</strong>
            <small>Read interview debriefs from your campus</small>
          </span>
          <ArrowRight aria-hidden="true" />
        </Link>
        <Link to="/student/mentorship">
          <MessageCircle aria-hidden="true" />
          <span>
            <strong>Talk it through</strong>
            <small>Find a senior who’s been there</small>
          </span>
          <ArrowRight aria-hidden="true" />
        </Link>
        <Link to="/student/peer-learning">
          <UsersRound aria-hidden="true" />
          <span>
            <strong>Learn alongside peers</strong>
            <small>Join a group that fits your goals</small>
          </span>
          <ArrowRight aria-hidden="true" />
        </Link>
      </section>
    </StudentWorkspaceLayout>
  );
}
