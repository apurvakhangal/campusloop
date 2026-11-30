import { useState, type FormEvent } from "react";
import { BookOpenCheck, CheckCircle2, Send } from "lucide-react";

import { AlumniWorkspaceLayout } from "@/components/alumni/alumni-workspace-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  StudentDemoNotice,
  StudentPageHeading,
} from "@/components/student/student-workspace-layout";
import { interviewDebriefs } from "@/lib/student-portal-data";
import {
  createAlumniDemoId,
  updateAlumniPortalState,
  useAlumniPortalState,
} from "@/lib/alumni-portal-state";

export function AlumniExperiencesPage() {
  const { state } = useAlumniPortalState();
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [year, setYear] = useState("2026");
  const [rounds, setRounds] = useState("");
  const [learning, setLearning] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const shareExperience = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const roundNotes = rounds
      .split("\n")
      .map((round) => round.trim())
      .filter(Boolean);
    if (!company.trim() || !role.trim() || !roundNotes.length || !learning.trim()) {
      setError("Add the company, role, at least one interview round, and a practical takeaway.");
      setNotice("");
      return;
    }

    updateAlumniPortalState((current) => ({
      ...current,
      interviewExperiences: [
        {
          id: createAlumniDemoId("alumni-experience"),
          company: company.trim(),
          role: role.trim(),
          year,
          rounds: roundNotes,
          learning: learning.trim(),
          sharedOn: new Intl.DateTimeFormat("en-IN", {
            month: "short",
            day: "numeric",
            year: "numeric",
            timeZone: "Asia/Kolkata",
          }).format(new Date()),
        },
        ...current.interviewExperiences,
      ],
      activities: [
        {
          id: createAlumniDemoId("alumni-activity"),
          title: "Interview experience shared",
          detail: `You added a ${company.trim()} interview story for students.`,
          date: "Just now",
          tint: "pink",
        },
        ...current.activities,
      ],
    }));
    setCompany("");
    setRole("");
    setRounds("");
    setLearning("");
    setError("");
    setNotice("Your interview experience is now saved in this browser tab.");
  };

  return (
    <AlumniWorkspaceLayout active="experiences">
      <StudentPageHeading
        eyebrow="A practical story can ease someone’s nerves"
        title="Interview experiences."
        description="Share what the process was like, the kind of preparation that helped, and what you’d tell the next student."
      />
      <StudentDemoNotice>
        Shared experiences are saved in this browser tab and are not reviewed or published to a
        campus library.
      </StudentDemoNotice>
      <form
        className="student-panel student-experience-form alumni-experience-form"
        onSubmit={shareExperience}
        noValidate
      >
        <div className="student-section-heading">
          <div>
            <p className="student-eyebrow">Share your experience</p>
            <h2>Start with the context</h2>
          </div>
          <BookOpenCheck aria-hidden="true" />
        </div>
        <div className="student-form-grid">
          <div className="student-form-field">
            <label htmlFor="alumni-experience-company">Company</label>
            <Input
              id="alumni-experience-company"
              onChange={(event) => setCompany(event.target.value)}
              placeholder="Company name"
              value={company}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="alumni-experience-role">Role</label>
            <Input
              id="alumni-experience-role"
              onChange={(event) => setRole(event.target.value)}
              placeholder="e.g. Software Engineer"
              value={role}
            />
          </div>
          <div className="student-form-field">
            <label htmlFor="alumni-experience-year">Interview year</label>
            <select
              id="alumni-experience-year"
              onChange={(event) => setYear(event.target.value)}
              value={year}
            >
              <option>2026</option>
              <option>2025</option>
              <option>2024</option>
              <option>2023</option>
            </select>
          </div>
          <div className="student-form-field student-form-field--full">
            <label htmlFor="alumni-experience-rounds">Interview rounds</label>
            <textarea
              id="alumni-experience-rounds"
              onChange={(event) => setRounds(event.target.value)}
              placeholder={
                "One round per line works well.\nExample: Technical interview — arrays and debugging"
              }
              rows={4}
              value={rounds}
            />
            <small>Leave out confidential questions and private interviewer details.</small>
          </div>
          <div className="student-form-field student-form-field--full">
            <label htmlFor="alumni-experience-learning">
              What would you tell a student preparing now?
            </label>
            <textarea
              id="alumni-experience-learning"
              onChange={(event) => setLearning(event.target.value)}
              placeholder="Share a practical tip, what surprised you, or what you wish you had practiced."
              rows={3}
              value={learning}
            />
          </div>
        </div>
        {error ? (
          <p className="student-action-message is-error" role="alert">
            {error}
          </p>
        ) : null}
        {notice ? (
          <p className="student-action-message is-success" role="status">
            {notice}
          </p>
        ) : null}
        <div className="student-form-actions">
          <span>
            <CheckCircle2 aria-hidden="true" /> Your story can help someone prepare
          </span>
          <Button className="campus-button campus-button--ink" type="submit">
            Save experience <Send aria-hidden="true" />
          </Button>
        </div>
      </form>

      <section className="student-panel alumni-experience-list">
        <div className="student-section-heading">
          <div>
            <p className="student-eyebrow">Your contributions</p>
            <h2>Experiences you’ve shared</h2>
          </div>
          <span className="alumni-section-count">{state.interviewExperiences.length} saved</span>
        </div>
        {state.interviewExperiences.length ? (
          state.interviewExperiences.map((experience) => (
            <article className="alumni-experience-story" key={experience.id}>
              <p className="student-eyebrow">
                {experience.company} · {experience.year}
              </p>
              <h3>{experience.role}</h3>
              <p>{experience.learning}</p>
              <ul>
                {experience.rounds.map((round, index) => (
                  <li key={`${experience.id}-${index}`}>
                    Round {index + 1}: {round}
                  </li>
                ))}
              </ul>
              <small>Saved {experience.sharedOn} · preview only</small>
            </article>
          ))
        ) : (
          <div className="student-empty-inline">
            <BookOpenCheck aria-hidden="true" />
            <p>Your saved experiences will appear here after you share one.</p>
          </div>
        )}
      </section>

      <section className="alumni-curated-experiences">
        <div className="student-section-heading">
          <div>
            <p className="student-eyebrow">Already in the CampusLoop library</p>
            <h2>Stories from the community</h2>
          </div>
        </div>
        <div className="student-debrief-grid">
          {interviewDebriefs.slice(0, 3).map((debrief, index) => (
            <article
              className={`student-debrief-card student-debrief-card--${index % 4}`}
              key={debrief.id}
            >
              <p className="student-eyebrow">
                {debrief.company} · {debrief.year}
              </p>
              <h3>{debrief.role}</h3>
              <p>{debrief.summary}</p>
              <small>
                {debrief.duration} · {debrief.department}
              </small>
            </article>
          ))}
        </div>
      </section>
    </AlumniWorkspaceLayout>
  );
}
