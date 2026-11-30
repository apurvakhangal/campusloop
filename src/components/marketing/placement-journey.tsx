import {
  ArrowDownRight,
  BadgeCheck,
  Compass,
  FileCheck2,
  MessageCircleMore,
  NotebookPen,
  UsersRound,
} from "lucide-react";

import { SectionHeading } from "@/components/common/section-heading";

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Explore opportunities that fit your campus, interests and next step.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Apply",
    description: "Understand eligibility and keep your applications moving.",
    icon: FileCheck2,
  },
  {
    number: "03",
    title: "Prepare",
    description: "Learn from interview stories, mentors and peers.",
    icon: NotebookPen,
  },
  {
    number: "04",
    title: "Interview",
    description: "Show up ready with practical preparation and shared experience.",
    icon: MessageCircleMore,
  },
  {
    number: "05",
    title: "Get selected",
    description: "Follow each milestone and celebrate your next step.",
    icon: BadgeCheck,
  },
  {
    number: "06",
    title: "Grow",
    description: "Share what you learned and help the next person move forward.",
    icon: UsersRound,
  },
];

export function PlacementJourney() {
  return (
    <section className="journey-section section-pad" id="how-it-works">
      <div className="site-container">
        <div className="journey-section__heading">
          <SectionHeading
            eyebrow="A simple rhythm"
            title="Discover to grow. You don’t have to do it alone."
          >
            <p>See how opportunities, preparation and people connect along the way.</p>
          </SectionHeading>
          <span className="journey-doodle" aria-hidden="true">
            start anywhere <ArrowDownRight />
          </span>
        </div>
        <ol aria-label="The placement journey" className="journey-steps">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <li className="journey-step" key={step.number}>
                <div className="journey-step__topline">
                  <span className="journey-step__number">{step.number}</span>
                  <span className="journey-step__icon" aria-hidden="true">
                    <Icon />
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
