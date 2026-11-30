import { useMemo, useState } from "react";
import { Inbox, Search } from "lucide-react";

import { AlumniRequestCard } from "@/components/alumni/alumni-request-card";
import { AlumniWorkspaceLayout } from "@/components/alumni/alumni-workspace-layout";
import {
  StudentDemoNotice,
  StudentPageHeading,
} from "@/components/student/student-workspace-layout";
import { useAlumniPortalState } from "@/lib/alumni-portal-state";

const filters = ["all", "pending", "accepted", "declined"] as const;
type RequestFilter = (typeof filters)[number];

export function AlumniRequestsPage() {
  const { state } = useAlumniPortalState();
  const [filter, setFilter] = useState<RequestFilter>("all");
  const [query, setQuery] = useState("");
  const requests = useMemo(() => {
    const search = query.trim().toLowerCase();
    return state.requests.filter((request) => {
      const matchesStatus = filter === "all" || request.status === filter;
      const matchesSearch =
        !search ||
        `${request.studentName} ${request.department} ${request.profileSummary} ${request.guidanceAreas.join(" ")}`
          .toLowerCase()
          .includes(search);
      return matchesStatus && matchesSearch;
    });
  }, [filter, query, state.requests]);

  return (
    <AlumniWorkspaceLayout active="requests">
      <StudentPageHeading
        eyebrow="A thoughtful reply starts a connection"
        title="Mentorship requests."
        description="Review each student’s context, see what they’d like help with, and decide whether the timing works for you."
      />
      <StudentDemoNotice>
        Accepting or declining updates only this preview. No student is contacted and no calendar
        booking is created outside this tab.
      </StudentDemoNotice>
      <section className="student-panel alumni-request-tools">
        <label className="student-search">
          <Search aria-hidden="true" />
          <span className="sr-only">Search mentorship requests</span>
          <input
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search students, skills, or interests"
            type="search"
            value={query}
          />
        </label>
        <div aria-label="Filter requests" className="alumni-request-filters">
          {filters.map((item) => (
            <button
              aria-pressed={filter === item}
              className={`alumni-filter-button${filter === item ? " is-active" : ""}`}
              key={item}
              onClick={() => setFilter(item)}
              type="button"
            >
              {item === "all" ? "All requests" : `${item.charAt(0).toUpperCase()}${item.slice(1)}`}
              <span>
                {item === "all"
                  ? state.requests.length
                  : state.requests.filter((request) => request.status === item).length}
              </span>
            </button>
          ))}
        </div>
      </section>
      {requests.length ? (
        <section aria-label="Mentorship request results" className="alumni-request-page-list">
          {requests.map((request) => (
            <AlumniRequestCard key={request.id} request={request} />
          ))}
        </section>
      ) : (
        <section className="student-panel student-empty-state alumni-page-empty">
          <Inbox aria-hidden="true" />
          <h2>No requests match this view.</h2>
          <p>Try a different status or search term. New mentorship requests will appear here.</p>
        </section>
      )}
    </AlumniWorkspaceLayout>
  );
}
