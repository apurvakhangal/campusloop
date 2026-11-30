import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import campusCollaboration from "@/assets/campusloop-campus-collaboration.jpg";
import mentorSession from "@/assets/campusloop-mentor-session.jpg";
import { SectionHeading } from "@/components/common/section-heading";

const communityRoles = [
  { name: "Students & peers", detail: "practising and finding a way forward" },
  { name: "Seniors & alumni", detail: "sharing what they know" },
  { name: "Placement teams", detail: "keeping everyone in the loop" },
];

export function CommunitySection() {
  return (
    <section className="community-section" id="community">
      <div className="site-container community-section__inner">
        <div className="community-section__copy" id="mentorship">
          <SectionHeading
            eyebrow="Mentorship and community"
            title="Peers practise together. Alumni help the next step feel closer."
          >
            <p>
              Learn with classmates, get perspective from people who have been there, and stay
              connected to the teams coordinating campus hiring.
            </p>
          </SectionHeading>
          <ul className="community-roles">
            {communityRoles.map((role, index) => (
              <li key={role.name}>
                <span className="community-roles__number">0{index + 1}</span>
                <span className="community-roles__name">{role.name}</span>
                <span className="community-roles__detail">{role.detail}</span>
              </li>
            ))}
          </ul>
          <Button asChild className="campus-button campus-button--ink" size="lg">
            <a href="#get-started">
              Explore the connected spaces <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
        <div className="community-photo">
          <img
            alt="Students discussing their placement journey together on campus"
            className="community-photo__main"
            height={1024}
            loading="lazy"
            src={campusCollaboration}
            width={1536}
          />
          <figure className="community-photo__detail">
            <img
              alt="A student getting guidance from an alumnus"
              height={1024}
              loading="lazy"
              src={mentorSession}
              width={1024}
            />
            <figcaption>One good conversation can change the whole week.</figcaption>
          </figure>
          <p className="community-photo__note">room for everyone</p>
        </div>
      </div>
    </section>
  );
}
