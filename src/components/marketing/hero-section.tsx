import { ArrowDown, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import campusCollaboration from "@/assets/campusloop-campus-collaboration.jpg";
import mentorSession from "@/assets/campusloop-mentor-session.jpg";

export function HeroSection() {
  return (
    <section className="hero-section paper-grid" id="home">
      <div className="site-container hero-section__inner">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span className="hero-kicker__dot" aria-hidden="true" />
            Your campus. Your career. One connected space.
          </p>
          <h1 className="hero-title">
            <span>Your placement journey,</span>
            <span className="hero-title__highlight">all in one place.</span>
          </h1>
          <p className="hero-description">
            Discover opportunities, learn from seniors, connect with mentors and navigate every step
            of your career journey — together.
          </p>
          <div className="hero-actions">
            <Button asChild className="campus-button campus-button--pink" size="lg">
              <a href="#opportunities">
                Explore CampusLoop <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild className="campus-button campus-button--outline" size="lg">
              <a href="#workspaces">
                Choose your workspace <ArrowDown aria-hidden="true" />
              </a>
            </Button>
          </div>
          <p className="hero-note">Made for students, alumni and placement teams.</p>
        </div>

        <div className="hero-collage" aria-label="Students sharing placement advice on campus">
          <img
            alt="University students sharing ideas around a laptop in a bright campus commons"
            className="hero-collage__main"
            height={1024}
            src={campusCollaboration}
            width={1536}
          />
          <div className="hero-collage__caption">
            <span className="caption-dot" aria-hidden="true" />
            Good things happen together
          </div>
          <div className="hero-collage__note">the people part matters, too</div>
          <div className="hero-collage__portrait">
            <img
              alt="A senior alumnus guiding a student through interview preparation"
              height={1024}
              loading="lazy"
              src={mentorSession}
              width={1024}
            />
            <p>Pass it on</p>
          </div>
        </div>
      </div>
    </section>
  );
}
