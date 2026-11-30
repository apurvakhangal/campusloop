import { useMemo, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock3,
  Plus,
  Search,
  Send,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  StudentDemoNotice,
  StudentPageHeading,
  StudentSearch,
  StudentWorkspaceLayout,
} from "@/components/student/student-workspace-layout";
import { interviewDebriefs, type InterviewDebrief } from "@/lib/student-portal-data";
import {
  createDemoId,
  updateStudentPortalState,
  useStudentPortalState,
} from "@/lib/student-portal-state";

function getAllDebriefs(
  submissions: ReturnType<typeof useStudentPortalState>["state"]["submittedExperiences"],
): InterviewDebrief[] {
  const studentDebriefs: InterviewDebrief[] = submissions.map((submission) => ({
    id: submission.id,
    company: submission.company,
    role: submission.role,
    year: submission.year,
    author: "Your preview contribution",
    department: "CampusLoop student",
    category: "Student contribution",
    difficulty: "Steady",
    duration: "Experience shared",
    summary: submission.learning,
    rounds: submission.rounds
      .split("\n")
      .map((round, index) =>
        round.trim() ? { title: `Round ${index + 1}`, detail: round.trim() } : null,
      )
      .filter((round): round is { title: string; detail: string } => round !== null),
    tips: [submission.learning],
  }));
  return [...studentDebriefs, ...interviewDebriefs];
}

export function StudentInterviewDebriefsPage() {
  const { state } = useStudentPortalState();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All topics");
  const debriefs = getAllDebriefs(state.submittedExperiences);
  const categories = ["All topics", ...new Set(debriefs.map((item) => item.category))];
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return debriefs.filter((item) => {
      const matchesQuery =
        !normalized ||
        `${item.company} ${item.role} ${item.category} ${item.summary}`
          .toLowerCase()
          .includes(normalized);
      return matchesQuery && (category === "All topics" || item.category === category);
    });
  }, [category, debriefs, query]);

  return (
    <StudentWorkspaceLayout active="/student/interview-debriefs">
      <StudentPageHeading
        eyebrow="Interview preparation"
        title="Learn from the conversations that came before."
        description="Honest notes from campus interviews, so you can prepare with context—not guesswork."
        action={
          <Button asChild className="campus-button campus-button--ink">
            <Link to="/student/submit-experience">
              <Plus aria-hidden="true" /> Share your experience
            </Link>
          </Button>
        }
      />
      <StudentDemoNotice>
        Example debriefs are sample content. Your contributions stay in this tab and aren’t sent for
        official verification.
      </StudentDemoNotice>
      <section className="student-panel student-library-tools">
        <StudentSearch
          label="Search interview debriefs"
          onChange={setQuery}
          placeholder="Company, role, or topic"
          value={query}
        />
        <label className="student-filter-select">
          <span>Topic</span>
          <select onChange={(event) => setCategory(event.target.value)} value={category}>
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <span className="student-result-count">{filtered.length} stories</span>
      </section>
      {filtered.length ? (
        <div className="student-debrief-grid">
          {filtered.map((debrief, index) => {
            const saved = state.savedDebriefIds.includes(debrief.id);
            return (
              <article
                className={`student-debrief-card student-debrief-card--${index % 4}`}
                key={debrief.id}
              >
                <div className="student-debrief-card__meta">
                  <span>{debrief.company}</span>
                  <button
                    aria-label={`${saved ? "Remove saved" : "Save"} ${debrief.company} story`}
                    aria-pressed={saved}
                    className={`student-icon-button student-save-button${saved ? " is-saved" : ""}`}
                    onClick={() =>
                      updateStudentPortalState((current) => ({
                        ...current,
                        savedDebriefIds: saved
                          ? current.savedDebriefIds.filter((id) => id !== debrief.id)
                          : [...current.savedDebriefIds, debrief.id],
                      }))
                    }
                    type="button"
                  >
                    <Bookmark aria-hidden="true" />
                  </button>
                </div>
                <p className="student-eyebrow">
                  {debrief.category} · Class of {debrief.year}
                </p>
                <h2>{debrief.role}</h2>
                <p className="student-debrief-card__summary">{debrief.summary}</p>
                <div className="student-debrief-card__footer">
                  <span>
                    <Clock3 aria-hidden="true" /> {debrief.duration}
                  </span>
                  <Link
                    className="student-text-link"
                    params={{ debriefId: debrief.id }}
                    to="/student/interview-debriefs/$debriefId"
                  >
                    Read debrief <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="student-panel student-empty-state">
          <Search aria-hidden="true" />
          <h2>No debriefs found.</h2>
          <p>Try another company, role, or topic.</p>
          <Button
            className="campus-button campus-button--outline"
            onClick={() => {
              setQuery("");
              setCategory("All topics");
            }}
            type="button"
          >
            Clear search
          </Button>
        </div>
      )}
    </StudentWorkspaceLayout>
  );
}

export function StudentInterviewDebriefDetailPage({ debriefId }: { debriefId: string }) {
  const { state } = useStudentPortalState();
  const debrief = getAllDebriefs(state.submittedExperiences).find((item) => item.id === debriefId);
  if (!debrief) {
    return (
      <StudentWorkspaceLayout active="/student/interview-debriefs">
        <div className="student-panel student-empty-state">
          <h1>This debrief isn’t available.</h1>
          <p>Explore the interview library for another story.</p>
          <Button asChild className="campus-button campus-button--ink">
            <Link to="/student/interview-debriefs">
              <ArrowLeft aria-hidden="true" /> Interview library
            </Link>
          </Button>
        </div>
      </StudentWorkspaceLayout>
    );
  }
  const saved = state.savedDebriefIds.includes(debrief.id);

  return (
    <StudentWorkspaceLayout active="/student/interview-debriefs">
      <Link className="student-back-link" to="/student/interview-debriefs">
        <ArrowLeft aria-hidden="true" /> Interview debrief library
      </Link>
      <article className="student-debrief-detail">
        <header className="student-debrief-detail__header">
          <span className="student-eyebrow">
            {debrief.company} · {debrief.category} · Class of {debrief.year}
          </span>
          <h1>{debrief.role}</h1>
          <p>{debrief.summary}</p>
          <div className="student-debrief-detail__byline">
            <span>
              Shared by <strong>{debrief.author}</strong> · {debrief.department}
            </span>
            <button
              aria-pressed={saved}
              className="campus-button campus-button--outline"
              onClick={() =>
                updateStudentPortalState((current) => ({
                  ...current,
                  savedDebriefIds: saved
                    ? current.savedDebriefIds.filter((id) => id !== debrief.id)
                    : [...current.savedDebriefIds, debrief.id],
                }))
              }
              type="button"
            >
              <Bookmark aria-hidden="true" /> {saved ? "Saved" : "Save story"}
            </button>
          </div>
        </header>
        <div className="student-debrief-detail__columns">
          <div>
            <section className="student-panel">
              <p className="student-eyebrow">The process</p>
              <h2>Round by round</h2>
              <ol className="student-round-list">
                {debrief.rounds.map((round, index) => (
                  <li key={`${round.title}-${index}`}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <strong>{round.title}</strong>
                      <p>{round.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
            <section className="student-panel">
              <p className="student-eyebrow">A few things I learned</p>
              <ul className="student-tips-list">
                {debrief.tips.map((tip) => (
                  <li key={tip}>
                    <CheckCircle2 aria-hidden="true" />
                    {tip}
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <aside className="student-debrief-detail__aside">
            <span className="student-debrief-detail__stamp">
              From campus,
              <br />
              with care.
            </span>
            <h2>Remember</h2>
            <p>
              Every interview is a conversation, not a script. Use these notes as context and bring
              your own questions.
            </p>
            <Link className="student-text-link" to="/student/mentorship">
              Practice with a mentor <ArrowRight aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </article>
    </StudentWorkspaceLayout>
  );
}

export function StudentSubmitExperiencePage() {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [year, setYear] = useState("2026");
  const [rounds, setRounds] = useState("");
  const [learning, setLearning] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!company.trim() || !role.trim() || !rounds.trim() || !learning.trim()) {
      setError("Complete the company, role, interview rounds, and key learning before saving.");
      return;
    }
    updateStudentPortalState((current) => ({
      ...current,
      submittedExperiences: [
        {
          id: createDemoId("debrief"),
          company: company.trim(),
          role: role.trim(),
          year,
          rounds: rounds.trim(),
          learning: learning.trim(),
          status: "Saved in this tab",
        },
        ...current.submittedExperiences,
      ],
    }));
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <StudentWorkspaceLayout active="/student/interview-debriefs">
        <section className="student-panel student-submission-success">
          <span>
            <CheckCircle2 aria-hidden="true" />
          </span>
          <p className="student-eyebrow">Experience saved in preview</p>
          <h1>Thanks for closing the loop.</h1>
          <p>
            Your story is now visible in the debrief library for this browser tab. It has not been
            submitted to a coordinator or verified.
          </p>
          <div className="student-submission-success__actions">
            <Button asChild className="campus-button campus-button--ink">
              <Link to="/student/interview-debriefs">
                Read the library <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild className="campus-button campus-button--outline">
              <Link to="/student/dashboard">Back to dashboard</Link>
            </Button>
          </div>
        </section>
      </StudentWorkspaceLayout>
    );
  }

  return (
    <StudentWorkspaceLayout active="/student/interview-debriefs">
      <Link className="student-back-link" to="/student/interview-debriefs">
        <ArrowLeft aria-hidden="true" /> Interview debrief library
      </Link>
      <StudentPageHeading
        eyebrow="Give the next student a head start"
        title="Share what the interview was really like."
        description="A clear, kind debrief can make someone else’s preparation feel less uncertain."
      />
      <StudentDemoNotice>
        Your draft is saved only in this browser tab when submitted. No coordinator review or
        publication service is connected.
      </StudentDemoNotice>
      <form className="student-panel student-experience-form" onSubmit={handleSubmit} noValidate>
        <div className="student-section-heading">
          <div>
            <p className="student-eyebrow">Your experience</p>
            <h2>Start with the context</h2>
          </div>
          <span className="student-form-step">01 / 01</span>
        </div>
        <div className="student-form-grid">
          <div className="student-form-field">
            <label htmlFor="debrief-company">Company</label>
            <Input
              autoComplete="organization"
              id="debrief-company"
              onChange={(event) => setCompany(event.target.value)}
              placeholder="Company name"
              value={company}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="debrief-role">Role you interviewed for</label>
            <Input
              id="debrief-role"
              onChange={(event) => setRole(event.target.value)}
              placeholder="e.g. Software Engineer"
              value={role}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="debrief-year">Interview year</label>
            <select
              id="debrief-year"
              onChange={(event) => setYear(event.target.value)}
              value={year}
            >
              <option>2026</option>
              <option>2025</option>
              <option>2024</option>
            </select>
          </div>
          <div className="student-form-field student-form-field--full">
            <label htmlFor="debrief-rounds">What happened in each round?</label>
            <textarea
              id="debrief-rounds"
              onChange={(event) => setRounds(event.target.value)}
              placeholder={
                "One round per line works well.\nExample: Online assessment — arrays and debugging"
              }
              rows={5}
              value={rounds}
            />
            <small>Please leave out private interviewer details or confidential questions.</small>
          </div>
          <div className="student-form-field student-form-field--full">
            <label htmlFor="debrief-learning">What would you tell a student preparing now?</label>
            <textarea
              id="debrief-learning"
              onChange={(event) => setLearning(event.target.value)}
              placeholder="Share a practical tip, what surprised you, or what you wish you had practiced."
              rows={4}
              value={learning}
            />
          </div>
        </div>
        {error ? (
          <p className="student-action-message is-error" role="alert">
            {error}
          </p>
        ) : null}
        <div className="student-form-actions">
          <span>Be specific, respectful, and helpful.</span>
          <Button className="campus-button campus-button--ink" size="lg" type="submit">
            Save debrief preview <Send aria-hidden="true" />
          </Button>
        </div>
      </form>
    </StudentWorkspaceLayout>
  );
}
