import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="final-cta-section section-pad" id="get-started">
      <div className="site-container">
        <div className="final-cta">
          <p className="final-cta__eyebrow">Your next chapter starts here</p>
          <h2>Make your next placement move count.</h2>
          <p className="final-cta__copy">
            Choose the space that fits your role in the campus journey and find your next step.
          </p>
          <Button asChild className="campus-button campus-button--ink" size="lg">
            <a href="#workspaces">
              Choose your space <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <a className="final-cta__signup" href="/signup">
            New to CampusLoop? Create a student account
          </a>
          <span className="final-cta__scribble" aria-hidden="true">
            you’ve got this
          </span>
        </div>
      </div>
    </section>
  );
}
