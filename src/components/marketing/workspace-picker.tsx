import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  GraduationCap,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import campusCollaboration from "@/assets/campusloop-campus-collaboration.jpg";
import mentorSession from "@/assets/campusloop-mentor-session.jpg";
import { SectionHeading } from "@/components/common/section-heading";
import { Button } from "@/components/ui/button";

const workspaces: {
  id: string;
  audience: string;
  title: string;
  description: string;
  features: string[];
  cta: string;
  to: "/student/dashboard" | "/alumni/dashboard" | "/tpc/dashboard";
  icon: LucideIcon;
  image?: string;
  imageAlt?: string;
  visualLabel: string;
}[] = [
  {
    id: "student",
    audience: "For students",
    title: "Student Space",
    description:
      "Discover placement opportunities, track applications, prepare for interviews and learn alongside your peers.",
    features: ["Opportunities & applications", "Interview preparation", "Peer learning"],
    cta: "Enter Student Space",
    to: "/student/dashboard",
    icon: GraduationCap,
    image: campusCollaboration,
    imageAlt: "Students comparing placement opportunities together on a laptop",
    visualLabel: "Find your next step",
  },
  {
    id: "alumni",
    audience: "For alumni & mentors",
    title: "Alumni & Mentor Space",
    description:
      "Share your experience, guide the next generation and help students prepare for their careers.",
    features: ["Mentorship requests", "Interview experiences", "Resources & availability"],
    cta: "Enter Alumni Space",
    to: "/alumni/dashboard",
    icon: UsersRound,
    image: mentorSession,
    imageAlt: "An alumnus guiding a student through interview preparation",
    visualLabel: "Pass your experience on",
  },
  {
    id: "tpc",
    audience: "For placement teams",
    title: "TPC & Placement Cell Space",
    description:
      "Coordinate recruitment drives, manage applications, communicate updates and oversee placement activities.",
    features: ["Recruitment drives", "Applications & shortlists", "Announcements & reports"],
    cta: "Enter TPC Workspace",
    to: "/tpc/dashboard",
    icon: ClipboardCheck,
    visualLabel: "Keep campus hiring in step",
  },
];

export function WorkspacePicker() {
  return (
    <section aria-labelledby="workspace-picker-title" className="workspace-section" id="workspaces">
      <div className="site-container">
        <SectionHeading
          align="center"
          eyebrow="Everyone has a place in the loop"
          title="One campus. Three connected spaces."
          titleId="workspace-picker-title"
        >
          <p>
            Whether you&apos;re finding your next opportunity, sharing your experience or managing
            placements, there&apos;s a space for you.
          </p>
        </SectionHeading>

        <div
          className="workspace-connection"
          aria-label="Students, alumni and placement teams connect"
        >
          <span>Students</span>
          <span aria-hidden="true">↔</span>
          <span>Alumni &amp; mentors</span>
          <span aria-hidden="true">↔</span>
          <span>Placement teams</span>
        </div>

        <div className="workspace-grid">
          {workspaces.map((workspace, index) => {
            const Icon = workspace.icon;

            return (
              <article
                aria-labelledby={`workspace-${workspace.id}-title`}
                className={`workspace-card workspace-card--${workspace.id}`}
                key={workspace.id}
              >
                <div className="workspace-card__visual">
                  {workspace.image ? (
                    <img
                      alt={workspace.imageAlt}
                      height={1024}
                      loading="lazy"
                      src={workspace.image}
                      width={workspace.id === "student" ? 1536 : 1024}
                    />
                  ) : (
                    <div aria-hidden="true" className="workspace-card__illustration">
                      <span>
                        <Icon />
                      </span>
                      <span className="workspace-card__line" />
                      <span className="workspace-card__line" />
                      <span className="workspace-card__line" />
                    </div>
                  )}
                  <span className="workspace-card__visual-label">
                    <Icon aria-hidden="true" />
                    {workspace.visualLabel}
                  </span>
                </div>
                <div className="workspace-card__body">
                  <div className="workspace-card__eyebrow">
                    <span>0{index + 1}</span>
                    <span>{workspace.audience}</span>
                  </div>
                  <h3 id={`workspace-${workspace.id}-title`}>{workspace.title}</h3>
                  <p>{workspace.description}</p>
                  <ul>
                    {workspace.features.map((feature) => (
                      <li key={feature}>
                        <BadgeCheck aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="campus-button campus-button--ink workspace-card__cta">
                    <Link to={workspace.to}>
                      {workspace.cta} <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
        <p className="workspace-demo-note">
          Workspace links open the local demo experience. They don&apos;t provide role-based access.
        </p>
      </div>
    </section>
  );
}
