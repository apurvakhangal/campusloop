import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Bookmark, CheckCircle2, MapPin, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  StudentDemoNotice,
  StudentPageHeading,
  StudentSearch,
  StudentWorkspaceLayout,
} from "@/components/student/student-workspace-layout";
import { useStudentOnboardingProfile } from "@/hooks/use-student-onboarding-profile";
import { opportunities, type Opportunity } from "@/lib/student-portal-data";
import {
  createDemoId,
  updateStudentPortalState,
  useStudentPortalState,
} from "@/lib/student-portal-state";

function OpportunityCard({ opportunity }: { opportunity: Opportunity }) {
  const { state } = useStudentPortalState();
  const saved = state.bookmarkedOpportunityIds.includes(opportunity.id);

  return (
    <article className={`student-opportunity-card is-${opportunity.tint}`}>
      <div className="student-opportunity-card__top">
        <span className="student-company-mark is-ink">{opportunity.company.slice(0, 1)}</span>
        <button
          aria-label={`${saved ? "Remove saved" : "Save"} ${opportunity.company} ${opportunity.role}`}
          aria-pressed={saved}
          className={`student-icon-button student-save-button${saved ? " is-saved" : ""}`}
          onClick={() =>
            updateStudentPortalState((current) => ({
              ...current,
              bookmarkedOpportunityIds: saved
                ? current.bookmarkedOpportunityIds.filter((id) => id !== opportunity.id)
                : [...current.bookmarkedOpportunityIds, opportunity.id],
            }))
          }
          type="button"
        >
          <Bookmark aria-hidden="true" />
        </button>
      </div>
      <p className="student-opportunity-card__company">
        {opportunity.company} <span>·</span> {opportunity.category}
      </p>
      <h2>{opportunity.role}</h2>
      <p className="student-opportunity-card__summary">{opportunity.summary}</p>
      <div className="student-opportunity-card__facts">
        <span>
          <MapPin aria-hidden="true" /> {opportunity.location} · {opportunity.workMode}
        </span>
        <span>
          <strong>{opportunity.compensation}</strong>
        </span>
      </div>
      <div className="student-opportunity-card__footer">
        <span>Apply by {opportunity.deadlineLabel}</span>
        <Link
          className="student-text-link"
          params={{ opportunityId: opportunity.id }}
          to="/student/opportunities/$opportunityId"
        >
          View drive <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function StudentOpportunitiesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All areas");
  const categories = ["All areas", ...new Set(opportunities.map((item) => item.category))];
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return opportunities.filter((opportunity) => {
      const matchesSearch =
        !normalized ||
        `${opportunity.company} ${opportunity.role} ${opportunity.location} ${opportunity.skills.join(" ")}`
          .toLowerCase()
          .includes(normalized);
      return matchesSearch && (category === "All areas" || opportunity.category === category);
    });
  }, [category, query]);

  return (
    <StudentWorkspaceLayout active="/student/opportunities">
      <StudentPageHeading
        eyebrow="Placement drives · Student space"
        title="Find a role that feels like your next move."
        description="Explore current opportunities, understand the details, and check eligibility before you apply."
      />
      <StudentDemoNotice>
        These are sample placement drives for preview only. Saving or applying updates this browser
        tab and does not contact a recruiter.
      </StudentDemoNotice>
      <section
        className="student-panel student-opportunity-tools"
        aria-label="Search and filter drives"
      >
        <StudentSearch
          label="Search placement opportunities"
          onChange={setQuery}
          placeholder="Search roles, companies, or skills"
          value={query}
        />
        <label className="student-filter-select">
          <span>Career area</span>
          <select onChange={(event) => setCategory(event.target.value)} value={category}>
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <span className="student-result-count">
          {filtered.length} {filtered.length === 1 ? "drive" : "drives"}
        </span>
      </section>
      {filtered.length ? (
        <div className="student-opportunity-grid">
          {filtered.map((opportunity) => (
            <OpportunityCard key={opportunity.id} opportunity={opportunity} />
          ))}
        </div>
      ) : (
        <div className="student-panel student-empty-state">
          <Search aria-hidden="true" />
          <h2>No drives match that search yet.</h2>
          <p>Try a different company, role, or career area.</p>
          <Button
            className="campus-button campus-button--outline"
            onClick={() => {
              setQuery("");
              setCategory("All areas");
            }}
            type="button"
          >
            Clear filters
          </Button>
        </div>
      )}
    </StudentWorkspaceLayout>
  );
}

export function StudentOpportunityDetailPage({ opportunityId }: { opportunityId: string }) {
  const opportunity = opportunities.find((item) => item.id === opportunityId);
  const { state } = useStudentPortalState();
  const profile = useStudentOnboardingProfile();
  const [notice, setNotice] = useState("");
  const [noticeType, setNoticeType] = useState<"success" | "error">("success");
  if (!opportunity) {
    return (
      <StudentWorkspaceLayout active="/student/opportunities">
        <div className="student-panel student-empty-state">
          <h1>We couldn’t find that placement drive.</h1>
          <p>It may have moved. Browse all current opportunities instead.</p>
          <Button asChild className="campus-button campus-button--ink">
            <Link to="/student/opportunities">
              <ArrowLeft aria-hidden="true" /> All drives
            </Link>
          </Button>
        </div>
      </StudentWorkspaceLayout>
    );
  }

  const application = state.applications.find((item) => item.opportunityId === opportunity.id);
  const isSaved = state.bookmarkedOpportunityIds.includes(opportunity.id);
  const gpa = Number.parseFloat(profile?.cgpa || "");
  const gpaScale = Number.parseFloat(profile?.cgpaScale || "10");
  const normalizedGpa = gpaScale > 0 ? (gpa / gpaScale) * 10 : Number.NaN;
  const hasProfile = Boolean(profile?.step === 5 && profile.university && profile.branch);
  const branchEligible = Boolean(
    profile &&
    (opportunity.eligibleBranches.includes("All branches") ||
      opportunity.eligibleBranches.includes(profile.branch)),
  );
  const gpaEligible = Number.isFinite(normalizedGpa) && normalizedGpa >= opportunity.minCgpa;
  const eligibilityMessage = !hasProfile
    ? "Complete your student profile to confirm your eligibility before applying."
    : !branchEligible
      ? `This drive is currently open to ${opportunity.eligibleBranches.join(", ")}. Your profile lists ${profile?.branch}.`
      : !gpaEligible
        ? `This drive requires a CGPA of ${opportunity.minCgpa} or above on a 10-point scale.`
        : "Your profile appears to meet the listed academic criteria. Confirm details with your placement coordinator.";
  const eligible = hasProfile && branchEligible && gpaEligible;

  const handleApply = () => {
    if (!eligible) {
      setNoticeType("error");
      setNotice(eligibilityMessage);
      return;
    }
    if (application) {
      setNoticeType("success");
      setNotice("This sample drive is already in your application tracker.");
      return;
    }
    updateStudentPortalState((current) => ({
      ...current,
      applications: [
        {
          id: createDemoId("application"),
          opportunityId: opportunity.id,
          status: "Application sent",
          stage: "Application received",
          appliedOn: new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
          updatedOn: "Just now",
        },
        ...current.applications,
      ],
    }));
    setNoticeType("success");
    setNotice("Demo application added to your tracker. No application was sent to the employer.");
  };

  return (
    <StudentWorkspaceLayout active="/student/opportunities">
      <Link className="student-back-link" to="/student/opportunities">
        <ArrowLeft aria-hidden="true" /> All placement drives
      </Link>
      <div className={`student-opportunity-detail-hero is-${opportunity.tint}`}>
        <div>
          <span className="student-opportunity-detail-hero__company">{opportunity.company}</span>
          <p className="student-eyebrow">
            {opportunity.category} · Class of {opportunity.batch}
          </p>
          <h1>{opportunity.role}</h1>
          <p>{opportunity.summary}</p>
          <div className="student-opportunity-detail-hero__facts">
            <span>
              <MapPin aria-hidden="true" /> {opportunity.location}
            </span>
            <span>{opportunity.workMode}</span>
            <strong>{opportunity.compensation}</strong>
          </div>
        </div>
        <aside className="student-apply-card">
          <span className="student-eyebrow">Registration closes</span>
          <strong>{opportunity.deadlineLabel}</strong>
          <p>
            Eligibility: {opportunity.minCgpa.toFixed(1)} CGPA minimum ·{" "}
            {opportunity.eligibleBranches.join(", ")}
          </p>
          <Button
            className="campus-button campus-button--ink"
            disabled={Boolean(application) || !eligible}
            onClick={handleApply}
            type="button"
          >
            {application ? "Added to tracker" : "Apply in preview"}{" "}
            {application ? <CheckCircle2 aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
          </Button>
          {!hasProfile ? (
            <Link className="student-inline-link" to="/signup">
              Complete your student profile first
            </Link>
          ) : null}
          <button
            aria-pressed={isSaved}
            className="student-button-quiet"
            onClick={() =>
              updateStudentPortalState((current) => ({
                ...current,
                bookmarkedOpportunityIds: isSaved
                  ? current.bookmarkedOpportunityIds.filter((id) => id !== opportunity.id)
                  : [...current.bookmarkedOpportunityIds, opportunity.id],
              }))
            }
            type="button"
          >
            <Bookmark aria-hidden="true" /> {isSaved ? "Saved to your list" : "Save this drive"}
          </button>
          {notice ? (
            <p className={`student-action-message is-${noticeType}`} role="status">
              {notice}
            </p>
          ) : null}
        </aside>
      </div>
      <div className="student-detail-columns">
        <section className="student-panel">
          <p className="student-eyebrow">About the role</p>
          <h2>What you’ll work on</h2>
          {opportunity.description.map((paragraph) => (
            <p className="student-prose" key={paragraph}>
              {paragraph}
            </p>
          ))}
          <h3>Skills they’re looking for</h3>
          <div className="student-chip-list">
            {opportunity.skills.map((skill) => (
              <span className="student-chip" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </section>
        <section className="student-panel">
          <p className="student-eyebrow">Recruitment journey</p>
          <h2>What to expect</h2>
          <ol className="student-round-list">
            {opportunity.rounds.map((round, index) => (
              <li key={round}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{round}</strong>
              </li>
            ))}
          </ol>
          <div className={`student-eligibility-note${eligible ? " is-eligible" : ""}`}>
            {eligible ? <CheckCircle2 aria-hidden="true" /> : <span aria-hidden="true">i</span>}
            <p>
              <strong>Eligibility check</strong>
              <br />
              {eligibilityMessage}
            </p>
          </div>
        </section>
      </div>
    </StudentWorkspaceLayout>
  );
}
