import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Check } from "lucide-react";

import { AlumniWorkspaceLayout } from "@/components/alumni/alumni-workspace-layout";
import {
  StudentDemoNotice,
  StudentPageHeading,
  StudentSearch,
} from "@/components/student/student-workspace-layout";
import { learningResources } from "@/lib/student-portal-data";
import { updateAlumniPortalState, useAlumniPortalState } from "@/lib/alumni-portal-state";

export function AlumniResourcesPage() {
  const { state } = useAlumniPortalState();
  const [selectedResourceId, setSelectedResourceId] = useState(learningResources[0]?.id ?? "");
  const [topic, setTopic] = useState("All topics");
  const [query, setQuery] = useState("");
  const topics = ["All topics", ...new Set(learningResources.map((resource) => resource.topic))];
  const resources = useMemo(() => {
    const search = query.trim().toLowerCase();
    return learningResources.filter((resource) => {
      const matchesTopic = topic === "All topics" || resource.topic === topic;
      const matchesQuery =
        !search ||
        `${resource.title} ${resource.topic} ${resource.summary}`.toLowerCase().includes(search);
      return matchesTopic && matchesQuery;
    });
  }, [query, topic]);
  const selected = resources.find((resource) => resource.id === selectedResourceId) ?? resources[0];

  return (
    <AlumniWorkspaceLayout active="resources">
      <StudentPageHeading
        eyebrow="Useful notes for the next conversation"
        title="Mentoring resources."
        description="Keep practical guides close for resume reviews, interview practice, and career conversations."
      />
      <StudentDemoNotice>
        These shared learning notes are sample content. Your saved resources remain in this browser
        tab.
      </StudentDemoNotice>
      <section className="student-panel student-library-tools alumni-resource-tools">
        <StudentSearch
          label="Search mentoring resources"
          onChange={setQuery}
          placeholder="Search guides and topics"
          value={query}
        />
        <label className="student-filter-select">
          <span>Topic</span>
          <select onChange={(event) => setTopic(event.target.value)} value={topic}>
            {topics.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <span className="student-result-count">{resources.length} resources</span>
      </section>
      <div className="student-resource-layout alumni-resource-layout">
        {resources.length ? (
          <div
            aria-label="Mentoring resource results"
            className="student-resource-grid"
            role="region"
          >
            {resources.map((resource, index) => {
              const saved = state.savedResourceIds.includes(resource.id);
              return (
                <article
                  aria-label={`Mentoring resource: ${resource.title}`}
                  className={`student-resource-card student-resource-card--${index % 4}${selected?.id === resource.id ? " is-selected" : ""}`}
                  key={resource.id}
                >
                  <div className="student-resource-card__meta">
                    <span>{resource.type}</span>
                    <span>{resource.readTime}</span>
                  </div>
                  <p className="student-eyebrow">{resource.topic}</p>
                  <h2>{resource.title}</h2>
                  <p>{resource.summary}</p>
                  <div className="student-resource-card__actions">
                    <button
                      className="student-text-link"
                      onClick={() => setSelectedResourceId(resource.id)}
                      type="button"
                    >
                      Read notes <ArrowRight aria-hidden="true" />
                    </button>
                    <button
                      aria-pressed={saved}
                      className="student-button-quiet"
                      onClick={() =>
                        updateAlumniPortalState((current) => ({
                          ...current,
                          savedResourceIds: saved
                            ? current.savedResourceIds.filter((id) => id !== resource.id)
                            : [...current.savedResourceIds, resource.id],
                        }))
                      }
                      type="button"
                    >
                      {saved ? <Check aria-hidden="true" /> : <BookOpen aria-hidden="true" />}
                      {saved ? "Saved" : "Save"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="student-panel student-empty-state alumni-resource-empty">
            <BookOpen aria-hidden="true" />
            <h2>No resources match that search.</h2>
            <p>Try a different title or topic.</p>
          </div>
        )}
        {selected ? (
          <aside className="student-panel student-resource-detail">
            <span className="student-resource-detail__icon">
              <BookOpen aria-hidden="true" />
            </span>
            <p className="student-eyebrow">
              {selected.topic} · {selected.readTime}
            </p>
            <h2>{selected.title}</h2>
            <p>{selected.summary}</p>
            <h3>Keep these in mind</h3>
            <ul>
              {selected.takeaways.map((takeaway) => (
                <li key={takeaway}>
                  <Check aria-hidden="true" />
                  {takeaway}
                </li>
              ))}
            </ul>
            <p className="student-resource-detail__footnote">
              A small starting point, shared by the CampusLoop community.
            </p>
          </aside>
        ) : null}
      </div>
    </AlumniWorkspaceLayout>
  );
}
