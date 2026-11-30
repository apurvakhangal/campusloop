import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MessageCircle,
  UserRound,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  StudentDemoNotice,
  StudentPageHeading,
  StudentWorkspaceLayout,
} from "@/components/student/student-workspace-layout";
import { mentors, type Mentor } from "@/lib/student-portal-data";
import {
  createDemoId,
  updateStudentPortalState,
  useStudentPortalState,
} from "@/lib/student-portal-state";

function MentorCard({ mentor }: { mentor: Mentor }) {
  const { state } = useStudentPortalState();
  const request = state.mentorshipRequests.find((item) => item.mentorId === mentor.id);
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");

  const sendRequest = () => {
    if (!message.trim()) {
      setNotice("Add a short note so the mentor knows what you’d like to discuss.");
      return;
    }
    updateStudentPortalState((current) => ({
      ...current,
      mentorshipRequests: [
        ...current.mentorshipRequests.filter((item) => item.mentorId !== mentor.id),
        {
          id: createDemoId("mentor-request"),
          mentorId: mentor.id,
          message: message.trim(),
          status: "Awaiting response",
          createdOn: "Just now",
        },
      ],
    }));
    setNotice("Demo request saved in this tab. The mentor has not been contacted.");
  };

  return (
    <article className={`student-mentor-card is-${mentor.tint}`}>
      <div className="student-mentor-card__top">
        <span className="student-mentor-avatar">{mentor.initials}</span>
        <span className="student-mentor-availability">
          <span /> Available
        </span>
      </div>
      <p className="student-eyebrow">
        {mentor.company} · {mentor.experience}
      </p>
      <h2>{mentor.name}</h2>
      <p className="student-mentor-card__role">{mentor.role}</p>
      <div className="student-chip-list">
        {mentor.focus.map((item) => (
          <span className="student-chip" key={item}>
            {item}
          </span>
        ))}
      </div>
      <p className="student-mentor-card__slot">
        <CalendarDays aria-hidden="true" /> Next opening: {mentor.nextSlot}
      </p>
      {request ? (
        <div className="student-request-state">
          <CheckCircle2 aria-hidden="true" />
          <span>
            <strong>Request saved</strong>
            <small>Awaiting response · preview only</small>
          </span>
          <button
            aria-label={`Remove mentorship request to ${mentor.name}`}
            onClick={() =>
              updateStudentPortalState((current) => ({
                ...current,
                mentorshipRequests: current.mentorshipRequests.filter(
                  (item) => item.id !== request.id,
                ),
              }))
            }
            type="button"
          >
            <X aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="student-mentor-request">
          <label htmlFor={`mentor-note-${mentor.id}`}>
            What would you like guidance on with {mentor.name}?
          </label>
          <textarea
            id={`mentor-note-${mentor.id}`}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="A short introduction or question"
            rows={2}
            value={message}
          />
          <div className="student-mentor-card__actions">
            <Button
              aria-label={`Request guidance from ${mentor.name}`}
              className="campus-button campus-button--ink"
              onClick={sendRequest}
              type="button"
            >
              Request guidance <ArrowRight aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}
      <Link
        aria-label={`Book a mock interview with ${mentor.name}`}
        className="student-inline-link"
        params={{ mentorId: mentor.id }}
        to="/student/mentorship/book/$mentorId"
      >
        Book a mock interview
      </Link>
      {notice ? (
        <p className="student-action-message" role="status">
          {notice}
        </p>
      ) : null}
    </article>
  );
}

export function StudentMentorshipPage() {
  const { state } = useStudentPortalState();

  return (
    <StudentWorkspaceLayout active="/student/mentorship">
      <StudentPageHeading
        eyebrow="Seniors, alumni, and you"
        title="The right conversation can change your next step."
        description="Find campus alumni who understand the transition you’re making—and ask for focused, practical guidance."
      />
      <StudentDemoNotice>
        Mentor profiles are examples. Requests and bookings are saved in this tab only; no mentor is
        contacted or calendar invite sent.
      </StudentDemoNotice>
      <section className="student-mentor-intro">
        <div>
          <span className="student-mentor-intro__icon">
            <MessageCircle aria-hidden="true" />
          </span>
          <div>
            <p className="student-eyebrow">Mentorship, made approachable</p>
            <h2>Come with a question. Leave with a next step.</h2>
          </div>
        </div>
        <p>
          Browse by the kind of help you need, write a little context, and choose a mock interview
          slot when you’re ready.
        </p>
      </section>
      <section className="student-mentor-grid" aria-label="Available example mentors">
        {mentors.map((mentor) => (
          <MentorCard key={mentor.id} mentor={mentor} />
        ))}
      </section>
      <section className="student-panel student-bookings-panel">
        <div className="student-section-heading">
          <div>
            <p className="student-eyebrow">Your mentoring space</p>
            <h2>Requests & mock interviews</h2>
          </div>
          <UserRound aria-hidden="true" />
        </div>
        {state.mentorshipRequests.length || state.bookings.length ? (
          <div className="student-booking-list">
            {state.mentorshipRequests.map((request) => {
              const mentor = mentors.find((item) => item.id === request.mentorId);
              return (
                <article className="student-booking-row" key={request.id}>
                  <span className="student-mentor-avatar student-mentor-avatar--small">
                    {mentor?.initials || "CL"}
                  </span>
                  <span>
                    <strong>Guidance request · {mentor?.name || "Campus mentor"}</strong>
                    <small>{request.message}</small>
                  </span>
                  <span className="student-status-pill">{request.status}</span>
                </article>
              );
            })}
            {state.bookings.map((booking) => {
              const mentor = mentors.find((item) => item.id === booking.mentorId);
              return (
                <article className="student-booking-row" key={booking.id}>
                  <span className="student-mentor-avatar student-mentor-avatar--small">
                    {mentor?.initials || "CL"}
                  </span>
                  <span>
                    <strong>Mock interview · {mentor?.name || "Campus mentor"}</strong>
                    <small>
                      {booking.date} at {booking.time} · {booking.focus}
                    </small>
                  </span>
                  <span className="student-status-pill">{booking.status}</span>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="student-empty-inline">
            <CalendarDays aria-hidden="true" />
            <p>Your requests and mock bookings will show up here.</p>
          </div>
        )}
      </section>
    </StudentWorkspaceLayout>
  );
}

export function StudentMockInterviewBookingPage({ mentorId }: { mentorId: string }) {
  const mentor = mentors.find((item) => item.id === mentorId);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [focus, setFocus] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  if (!mentor) {
    return (
      <StudentWorkspaceLayout active="/student/mentorship">
        <div className="student-panel student-empty-state">
          <h1>That mentor isn’t available in this preview.</h1>
          <Button asChild className="campus-button campus-button--ink">
            <Link to="/student/mentorship">
              <ArrowLeft aria-hidden="true" /> Back to mentorship
            </Link>
          </Button>
        </div>
      </StudentWorkspaceLayout>
    );
  }

  const submitBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!date || !time || !focus.trim()) {
      setError("Choose a date, time, and focus for your mock interview.");
      return;
    }
    updateStudentPortalState((current) => ({
      ...current,
      bookings: [
        ...current.bookings,
        {
          id: createDemoId("mock-booking"),
          mentorId,
          date,
          time,
          focus: focus.trim(),
          status: "Requested",
        },
      ],
    }));
    setError("");
    setDone(true);
  };

  return (
    <StudentWorkspaceLayout active="/student/mentorship">
      <Link className="student-back-link" to="/student/mentorship">
        <ArrowLeft aria-hidden="true" /> Mentorship
      </Link>
      {done ? (
        <section className="student-panel student-submission-success">
          <span>
            <CheckCircle2 aria-hidden="true" />
          </span>
          <p className="student-eyebrow">Mock interview request saved</p>
          <h1>You’ve made space to practice.</h1>
          <p>
            Your demo booking request is visible on the mentorship page. This preview did not
            contact {mentor.name} or add anything to a calendar.
          </p>
          <Button asChild className="campus-button campus-button--ink">
            <Link to="/student/mentorship">
              View requests & bookings <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </section>
      ) : (
        <>
          <StudentPageHeading
            eyebrow="One-to-one practice"
            title={`Book a mock with ${mentor.name}.`}
            description={`${mentor.role} at ${mentor.company} · ${mentor.experience}`}
          />
          <StudentDemoNotice>
            Choose a time to create a local preview request. No calendar is connected, and the slot
            is not confirmed.
          </StudentDemoNotice>
          <form className="student-panel student-booking-form" onSubmit={submitBooking} noValidate>
            <div className="student-booking-mentor">
              <span className="student-mentor-avatar">{mentor.initials}</span>
              <span>
                <strong>{mentor.name}</strong>
                <small>Next example opening: {mentor.nextSlot}</small>
              </span>
            </div>
            <div className="student-form-grid">
              <div className="student-form-field">
                <label htmlFor="mock-date">Preferred date</label>
                <Input
                  id="mock-date"
                  min="2026-12-01"
                  onChange={(event) => setDate(event.target.value)}
                  type="date"
                  value={date}
                />
              </div>
              <div className="student-form-field">
                <label htmlFor="mock-time">Preferred time</label>
                <select
                  id="mock-time"
                  onChange={(event) => setTime(event.target.value)}
                  value={time}
                >
                  <option value="">Choose a time</option>
                  <option>11:00 AM</option>
                  <option>4:00 PM</option>
                  <option>6:00 PM</option>
                  <option>7:00 PM</option>
                </select>
              </div>
              <div className="student-form-field student-form-field--full">
                <label htmlFor="mock-focus">What would you like to practice?</label>
                <textarea
                  id="mock-focus"
                  onChange={(event) => setFocus(event.target.value)}
                  placeholder="e.g. A technical interview focused on data structures"
                  rows={4}
                  value={focus}
                />
                <small>A little context helps make a practice session useful.</small>
              </div>
            </div>
            {error ? (
              <p className="student-action-message is-error" role="alert">
                {error}
              </p>
            ) : null}
            <div className="student-form-actions">
              <span>
                <Clock3 aria-hidden="true" /> Around 30–45 minutes
              </span>
              <Button className="campus-button campus-button--ink" size="lg" type="submit">
                Save booking request <CalendarDays aria-hidden="true" />
              </Button>
            </div>
          </form>
        </>
      )}
    </StudentWorkspaceLayout>
  );
}
