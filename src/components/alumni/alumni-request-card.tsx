import { CalendarDays, Check, MessageCircle, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatAlumniDate } from "@/lib/alumni-formatting";
import type { AlumniMentorshipRequest } from "@/lib/alumni-portal-data";
import { respondToAlumniRequest } from "@/lib/alumni-portal-state";

export function AlumniRequestCard({ request }: { request: AlumniMentorshipRequest }) {
  return (
    <article className="alumni-request">
      <div className="alumni-request__identity">
        <span className="student-mentor-avatar student-mentor-avatar--small">
          {request.initials}
        </span>
        <div>
          <h3>{request.studentName}</h3>
          <p>
            {request.department} · {request.year}
          </p>
        </div>
        <span className={`student-status-pill alumni-request__status is-${request.status}`}>
          {request.status}
        </span>
      </div>
      <p className="alumni-request__summary">{request.profileSummary}</p>
      <div className="alumni-request__meta">
        <span>
          <MessageCircle aria-hidden="true" /> {request.sessionType}
        </span>
        <span>
          <CalendarDays aria-hidden="true" /> Requested{" "}
          {formatAlumniDate(request.requestedOn, {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
      </div>
      <div className="student-chip-list">
        {request.guidanceAreas.map((area) => (
          <span className="student-chip" key={area}>
            {area}
          </span>
        ))}
      </div>
      {request.status === "pending" ? (
        <div className="alumni-request__actions">
          <Button
            aria-label={`Accept request from ${request.studentName}`}
            className="campus-button campus-button--ink"
            onClick={() => respondToAlumniRequest(request.id, "accepted")}
            type="button"
          >
            Accept <Check aria-hidden="true" />
          </Button>
          <Button
            aria-label={`Decline request from ${request.studentName}`}
            className="campus-button campus-button--outline"
            onClick={() => respondToAlumniRequest(request.id, "declined")}
            type="button"
          >
            Decline <X aria-hidden="true" />
          </Button>
        </div>
      ) : null}
    </article>
  );
}
