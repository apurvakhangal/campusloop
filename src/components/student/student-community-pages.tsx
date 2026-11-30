import { useState, type FormEvent } from "react";
import { ArrowRight, BookOpen, Check, MessageCircle, Plus, UsersRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  StudentDemoNotice,
  StudentPageHeading,
  StudentWorkspaceLayout,
} from "@/components/student/student-workspace-layout";
import { learningResources, peerGroups } from "@/lib/student-portal-data";
import {
  createDemoId,
  updateStudentPortalState,
  useStudentPortalState,
} from "@/lib/student-portal-state";

const examplePosts = [
  {
    groupId: "dsa-study-circle",
    author: "A student",
    text: "What helped you get unstuck when you first started graph problems?",
    time: "Today · 10:15 AM",
  },
  {
    groupId: "product-portfolio",
    author: "A student",
    text: "I’m collecting examples of portfolio case studies that show the messy middle, not only the final screens.",
    time: "Yesterday",
  },
  {
    groupId: "analytics-lab",
    author: "A student",
    text: "For SQL practice, do you sketch the output grain before or after writing the joins?",
    time: "Nov 28",
  },
];

export function StudentPeerLearningPage() {
  const { state } = useStudentPortalState();
  const joinedGroups = peerGroups.filter((group) => state.joinedGroupIds.includes(group.id));
  const [selectedGroup, setSelectedGroup] = useState(joinedGroups[0]?.id || "");
  const [postText, setPostText] = useState("");
  const [notice, setNotice] = useState("");

  const handlePost = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedGroup) {
      setNotice("Join a peer group before starting a discussion.");
      return;
    }
    if (!postText.trim()) {
      setNotice("Add a question or thought before sharing.");
      return;
    }
    updateStudentPortalState((current) => ({
      ...current,
      communityPosts: [
        {
          id: createDemoId("community-post"),
          groupId: selectedGroup,
          text: postText.trim(),
          createdOn: "Just now",
        },
        ...current.communityPosts,
      ],
    }));
    setPostText("");
    setNotice("Your post is visible in this tab’s preview. It wasn’t sent to a live community.");
  };

  return (
    <StudentWorkspaceLayout active="/student/peer-learning">
      <StudentPageHeading
        eyebrow="Learn alongside your people"
        title="Good questions grow better together."
        description="Find a small circle for the things you’re working on and share progress without needing to have it all figured out."
      />
      <StudentDemoNotice>
        Groups and discussion prompts are examples. Joining or posting updates this tab only; there
        is no live messaging service.
      </StudentDemoNotice>
      <section className="student-section-heading student-peer-section-heading">
        <div>
          <p className="student-eyebrow">Find your circle</p>
          <h2>Peer-learning groups</h2>
        </div>
        <span className="student-result-count">{joinedGroups.length} joined</span>
      </section>
      <div className="student-peer-grid">
        {peerGroups.map((group) => {
          const joined = state.joinedGroupIds.includes(group.id);
          return (
            <article className={`student-peer-card is-${group.tint}`} key={group.id}>
              <span className="student-peer-card__icon">
                <UsersRound aria-hidden="true" />
              </span>
              <p className="student-eyebrow">
                {group.members} students · {group.topic}
              </p>
              <h2>{group.name}</h2>
              <p className="student-peer-card__meetup">Next circle: {group.nextMeetup}</p>
              <Button
                aria-label={`${joined ? "Leave" : "Join"} ${group.name}`}
                aria-pressed={joined}
                className={
                  joined
                    ? "campus-button campus-button--outline"
                    : "campus-button campus-button--ink"
                }
                onClick={() =>
                  updateStudentPortalState((current) => ({
                    ...current,
                    joinedGroupIds: joined
                      ? current.joinedGroupIds.filter((id) => id !== group.id)
                      : [...current.joinedGroupIds, group.id],
                  }))
                }
                type="button"
              >
                {joined ? (
                  <>
                    <Check aria-hidden="true" /> Joined
                  </>
                ) : (
                  <>
                    <Plus aria-hidden="true" /> Join group
                  </>
                )}
              </Button>
            </article>
          );
        })}
      </div>
      <section className="student-peer-discussion">
        <div className="student-panel student-peer-compose">
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">Start a conversation</p>
              <h2>What are you thinking about?</h2>
            </div>
            <MessageCircle aria-hidden="true" />
          </div>
          <form onSubmit={handlePost} noValidate>
            <label htmlFor="peer-group">Share with a group you’ve joined</label>
            <select
              id="peer-group"
              onChange={(event) => setSelectedGroup(event.target.value)}
              value={selectedGroup}
            >
              <option value="">Choose a group</option>
              {joinedGroups.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name}
                </option>
              ))}
            </select>
            <label htmlFor="peer-post">Question or thought</label>
            <textarea
              id="peer-post"
              onChange={(event) => setPostText(event.target.value)}
              placeholder="Share a question, a useful resource, or a small win..."
              rows={4}
              value={postText}
            />
            {notice ? (
              <p className="student-action-message" role="status">
                {notice}
              </p>
            ) : null}
            <Button className="campus-button campus-button--ink" type="submit">
              Share in preview <ArrowRight aria-hidden="true" />
            </Button>
          </form>
        </div>
        <div className="student-panel student-peer-feed">
          <div className="student-section-heading">
            <div>
              <p className="student-eyebrow">From the circles</p>
              <h2>Questions worth a pause</h2>
            </div>
            <MessageCircle aria-hidden="true" />
          </div>
          <div className="student-peer-post-list">
            {[
              ...state.communityPosts.map((post) => ({
                ...post,
                author: "You",
                time: post.createdOn,
              })),
              ...examplePosts,
            ]
              .filter(
                (post) =>
                  !joinedGroups.length || joinedGroups.some((group) => group.id === post.groupId),
              )
              .map((post, index) => {
                const group = peerGroups.find((item) => item.id === post.groupId);
                return (
                  <article className="student-peer-post" key={`${post.groupId}-${index}`}>
                    <span className="student-peer-post__group">
                      {group?.name || "Campus circle"}
                    </span>
                    <p>{post.text}</p>
                    <small>
                      {post.author} · {post.time}
                    </small>
                  </article>
                );
              })}
            {!joinedGroups.length ? (
              <p className="student-muted-copy">
                Join a group to see its discussion prompts and share a question.
              </p>
            ) : null}
          </div>
        </div>
      </section>
    </StudentWorkspaceLayout>
  );
}

export function StudentResourcesPage() {
  const { state } = useStudentPortalState();
  const [selectedResourceId, setSelectedResourceId] = useState(learningResources[0]?.id || "");
  const [topic, setTopic] = useState("All topics");
  const topics = ["All topics", ...new Set(learningResources.map((resource) => resource.topic))];
  const filtered = learningResources.filter(
    (resource) => topic === "All topics" || resource.topic === topic,
  );
  const selected = learningResources.find((resource) => resource.id === selectedResourceId);

  return (
    <StudentWorkspaceLayout active="/student/resources">
      <StudentPageHeading
        eyebrow="A shelf for your next step"
        title="Resources worth keeping close."
        description="Peer notes and practical guides for applications, interviews, and all the in-between moments."
      />
      <StudentDemoNotice>
        These are sample learning notes, not official placement guidance. Saved resources stay in
        this browser tab.
      </StudentDemoNotice>
      <section className="student-panel student-resource-toolbar">
        <label className="student-filter-select">
          <span>Browse by topic</span>
          <select onChange={(event) => setTopic(event.target.value)} value={topic}>
            {topics.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <span className="student-result-count">{filtered.length} resources</span>
      </section>
      <div className="student-resource-layout">
        <div className="student-resource-grid">
          {filtered.map((resource, index) => {
            const saved = state.savedResourceIds.includes(resource.id);
            return (
              <article
                className={`student-resource-card student-resource-card--${index % 4}${selectedResourceId === resource.id ? " is-selected" : ""}`}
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
                      updateStudentPortalState((current) => ({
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
              A small starting point, shared by the CampusLoop student community.
            </p>
          </aside>
        ) : null}
      </div>
    </StudentWorkspaceLayout>
  );
}
