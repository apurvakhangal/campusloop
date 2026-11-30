import {
  BellRing,
  BookOpenCheck,
  BriefcaseBusiness,
  CalendarDays,
  ClipboardCheck,
  UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import campusCollaboration from "@/assets/campusloop-campus-collaboration.jpg";
import interviewPrep from "@/assets/campusloop-interview-prep.jpg";
import mentorSession from "@/assets/campusloop-mentor-session.jpg";
import { SectionHeading } from "@/components/common/section-heading";

type FeatureCardData = {
  title: string;
  description: string;
  kicker: string;
  kind: string;
  icon: LucideIcon;
  anchor?: string;
  image?: string;
  imageAlt?: string;
};

const features: FeatureCardData[] = [
  {
    title: "Placement opportunities",
    description: "Find companies, roles and eligibility details without piecing updates together.",
    kicker: "One clear opportunity board",
    kind: "opportunities",
    icon: BriefcaseBusiness,
    image: campusCollaboration,
    imageAlt: "Students comparing opportunities on a laptop in a campus commons",
  },
  {
    title: "Application tracking",
    description:
      "Follow each application and placement milestone from first step to final outcome.",
    kicker: "Stay oriented",
    kind: "tracker",
    icon: CalendarDays,
  },
  {
    title: "Smart alerts",
    description: "Keep deadlines, announcements and important placement changes close at hand.",
    kicker: "Know what changed",
    kind: "updates",
    icon: BellRing,
  },
  {
    title: "Interview experiences",
    description:
      "Prepare with company-specific stories and practical guidance from people who have been there.",
    kicker: "Learn from experience",
    kind: "interviews",
    icon: BookOpenCheck,
    anchor: "interview-prep",
    image: interviewPrep,
    imageAlt: "A student reviewing interview notes beside her laptop",
  },
  {
    title: "Alumni mentorship",
    description: "Find perspective from seniors and alumni who understand your campus journey.",
    kicker: "Ask someone who knows",
    kind: "mentors",
    icon: UsersRound,
    image: mentorSession,
    imageAlt: "An alumnus helping a student prepare in a campus library",
  },
  {
    title: "Peer learning",
    description: "Practise, share notes and grow alongside classmates on the same journey.",
    kicker: "Grow side by side",
    kind: "peers",
    icon: UsersRound,
    anchor: "peer-learning",
  },
  {
    title: "Placement administration",
    description:
      "Give placement teams one place to coordinate recruiters, drives, applications and updates.",
    kicker: "The campus-wide view",
    kind: "coordination",
    icon: ClipboardCheck,
  },
];

function FeatureCard({ feature }: { feature: FeatureCardData }) {
  const Icon = feature.icon;

  return (
    <article className={`feature-card feature-card--${feature.kind}`} id={feature.anchor}>
      {feature.image ? (
        <img
          alt={feature.imageAlt ?? ""}
          className="feature-card__image"
          height={1024}
          loading="lazy"
          src={feature.image}
          width={feature.kind === "opportunities" ? 1536 : 1024}
        />
      ) : (
        <span className="feature-card__icon" aria-hidden="true">
          <Icon />
        </span>
      )}
      <div className="feature-card__content">
        <p className="feature-card__kicker">{feature.kicker}</p>
        <h3>{feature.title}</h3>
        <p className="feature-card__description">{feature.description}</p>
      </div>
    </article>
  );
}

export function FeatureShowcase() {
  return (
    <section className="feature-section section-pad" id="opportunities">
      <div className="site-container">
        <SectionHeading
          align="center"
          eyebrow="The pieces, in one place"
          title="A clearer path through the placement season."
        >
          <p>
            From the first opportunity to the final conversation, the right people and information
            make each step feel more manageable.
          </p>
        </SectionHeading>
        <div className="feature-grid">
          {features.map((feature) => (
            <FeatureCard feature={feature} key={feature.kind} />
          ))}
        </div>
      </div>
    </section>
  );
}
