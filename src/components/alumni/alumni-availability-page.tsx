import { useState, type FormEvent } from "react";
import { CalendarDays, Clock3, Plus, Trash2 } from "lucide-react";

import { AlumniWorkspaceLayout } from "@/components/alumni/alumni-workspace-layout";
import { Button } from "@/components/ui/button";
import {
  StudentDemoNotice,
  StudentPageHeading,
} from "@/components/student/student-workspace-layout";
import {
  getAlumniAvailabilitySummary,
  type AlumniAvailabilitySlot,
} from "@/lib/alumni-portal-data";
import {
  createAlumniDemoId,
  updateAlumniPortalState,
  useAlumniPortalState,
} from "@/lib/alumni-portal-state";

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const startTimes = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
];

function formatTime(value: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(new Date(`2026-01-01T${value}:00+05:30`));
}

export function AlumniAvailabilityPage() {
  const { state } = useAlumniPortalState();
  const [day, setDay] = useState("Wednesday");
  const [startTime, setStartTime] = useState("18:00");
  const [durationMinutes, setDurationMinutes] = useState(45);
  const [notice, setNotice] = useState("");
  const summary = getAlumniAvailabilitySummary(state.availability);

  const addAvailability = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state.availability.some((slot) => slot.day === day && slot.startTime === startTime)) {
      setNotice("That weekly time is already on your schedule.");
      return;
    }
    const slot: AlumniAvailabilitySlot = {
      id: createAlumniDemoId("availability"),
      day,
      startTime,
      durationMinutes,
      enabled: true,
    };
    updateAlumniPortalState((current) => ({
      ...current,
      availability: [...current.availability, slot].sort(
        (left, right) =>
          weekdays.indexOf(left.day) - weekdays.indexOf(right.day) ||
          left.startTime.localeCompare(right.startTime),
      ),
      activities: [
        {
          id: createAlumniDemoId("alumni-activity"),
          title: "Availability updated",
          detail: `You added a ${durationMinutes}-minute opening on ${day}.`,
          date: "Just now",
          tint: "yellow",
        },
        ...current.activities,
      ],
    }));
    setNotice("Your weekly availability was updated in this browser tab.");
  };

  const updateSlot = (
    slotId: string,
    update: (slot: AlumniAvailabilitySlot) => AlumniAvailabilitySlot,
  ) => {
    updateAlumniPortalState((current) => ({
      ...current,
      availability: current.availability.map((slot) => (slot.id === slotId ? update(slot) : slot)),
    }));
    setNotice("Your weekly availability was updated in this browser tab.");
  };

  return (
    <AlumniWorkspaceLayout active="availability">
      <StudentPageHeading
        eyebrow="Make mentoring work for your week"
        title="Your availability."
        description="Set a few regular windows when you can meet students. They can request a conversation during these times."
      />
      <StudentDemoNotice>
        Availability changes are saved in this browser tab. No calendar is connected and no
        invitations are sent.
      </StudentDemoNotice>
      <section className="alumni-availability-summary">
        <span className="alumni-availability__icon">
          <CalendarDays aria-hidden="true" />
        </span>
        <div>
          <p className="student-eyebrow">Current status</p>
          <h2>{summary.label}</h2>
          <p>{summary.detail}</p>
        </div>
      </section>
      <div className="alumni-dashboard-grid alumni-page-columns">
        <section className="student-panel alumni-panel">
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">Your repeating schedule</p>
              <h2>Weekly windows</h2>
            </div>
            <Clock3 aria-hidden="true" />
          </div>
          {state.availability.length ? (
            <div className="alumni-slot-list">
              {state.availability.map((slot) => (
                <article
                  className={`alumni-slot${slot.enabled ? "" : " is-disabled"}`}
                  key={slot.id}
                >
                  <span className="alumni-slot__day">{slot.day.slice(0, 3)}</span>
                  <span className="alumni-slot__time">
                    <strong>{slot.day}</strong>
                    <small>
                      {formatTime(slot.startTime)} · {slot.durationMinutes} minutes
                    </small>
                  </span>
                  <Button
                    aria-pressed={slot.enabled}
                    className="campus-button campus-button--outline alumni-slot__toggle"
                    onClick={() =>
                      updateSlot(slot.id, (current) => ({ ...current, enabled: !current.enabled }))
                    }
                    type="button"
                    variant="outline"
                  >
                    {slot.enabled ? "Available" : "Paused"}
                  </Button>
                  <button
                    aria-label={`Remove ${slot.day} opening`}
                    className="student-icon-button alumni-slot__remove"
                    onClick={() =>
                      updateAlumniPortalState((current) => ({
                        ...current,
                        availability: current.availability.filter((item) => item.id !== slot.id),
                      }))
                    }
                    type="button"
                  >
                    <Trash2 aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="student-empty-inline">
              <CalendarDays aria-hidden="true" />
              <p>No weekly windows yet. Add one to let students know when you’re free.</p>
            </div>
          )}
        </section>
        <form className="student-panel alumni-slot-form" onSubmit={addAvailability}>
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">A little flexibility helps</p>
              <h2>Add a time</h2>
            </div>
            <Plus aria-hidden="true" />
          </div>
          <div className="student-form-grid alumni-slot-form__fields">
            <div className="student-form-field student-form-field--full">
              <label htmlFor="availability-day">Day of the week</label>
              <select
                id="availability-day"
                onChange={(event) => setDay(event.target.value)}
                value={day}
              >
                {weekdays.map((weekday) => (
                  <option key={weekday}>{weekday}</option>
                ))}
              </select>
            </div>
            <div className="student-form-field">
              <label htmlFor="availability-time">Start time</label>
              <select
                id="availability-time"
                onChange={(event) => setStartTime(event.target.value)}
                value={startTime}
              >
                {startTimes.map((time) => (
                  <option key={time} value={time}>
                    {formatTime(time)}
                  </option>
                ))}
              </select>
            </div>
            <div className="student-form-field">
              <label htmlFor="availability-duration">Session length</label>
              <select
                id="availability-duration"
                onChange={(event) => setDurationMinutes(Number(event.target.value))}
                value={durationMinutes}
              >
                <option value={30}>30 minutes</option>
                <option value={45}>45 minutes</option>
                <option value={60}>60 minutes</option>
              </select>
            </div>
          </div>
          {notice ? (
            <p className="student-action-message" role="status">
              {notice}
            </p>
          ) : null}
          <Button className="campus-button campus-button--ink" type="submit">
            Add weekly time <Plus aria-hidden="true" />
          </Button>
        </form>
      </div>
    </AlumniWorkspaceLayout>
  );
}
