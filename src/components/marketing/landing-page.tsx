import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { CommunitySection } from "@/components/marketing/community-section";
import { FeatureShowcase } from "@/components/marketing/feature-showcase";
import { FinalCta } from "@/components/marketing/final-cta";
import { HeroSection } from "@/components/marketing/hero-section";
import { PlacementJourney } from "@/components/marketing/placement-journey";
import { WorkspacePicker } from "@/components/marketing/workspace-picker";

export function LandingPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <div
          aria-label="CampusLoop connects students, alumni and placement teams"
          className="value-strip"
          role="group"
        >
          <span className="value-strip__item">Students</span>
          <span aria-hidden="true" className="value-strip__separator">
            ↔
          </span>
          <span className="value-strip__item">Alumni &amp; mentors</span>
          <span aria-hidden="true" className="value-strip__separator">
            ↔
          </span>
          <span className="value-strip__item">Placement teams</span>
        </div>
        <WorkspacePicker />
        <FeatureShowcase />
        <PlacementJourney />
        <CommunitySection />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
