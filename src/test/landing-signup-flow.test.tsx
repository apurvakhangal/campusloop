import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SiteFooter } from "@/components/layout/site-footer";
import { CommunitySection } from "@/components/marketing/community-section";
import { FeatureShowcase } from "@/components/marketing/feature-showcase";
import { FinalCta } from "@/components/marketing/final-cta";
import { SiteHeader } from "@/components/navigation/site-header";

describe("Landing page sign-up flow", () => {
  it("connects the header, final CTA, and footer sign-up links to the signup route", () => {
    render(
      <>
        <SiteHeader />
        <FinalCta />
        <SiteFooter />
      </>,
    );

    expect(screen.getByRole("link", { name: "Join CampusLoop" })).toHaveAttribute(
      "href",
      "/signup",
    );
    fireEvent.click(screen.getByRole("button", { name: "Open navigation menu" }));
    expect(screen.getAllByRole("link", { name: "Join CampusLoop" })).toHaveLength(2);
    expect(screen.getAllByRole("link", { name: "Join CampusLoop" })[1]).toHaveAttribute(
      "href",
      "/signup",
    );
    expect(screen.getByRole("link", { name: "Get started" })).toHaveAttribute("href", "/signup");
    expect(
      screen.getByRole("link", { name: "New to CampusLoop? Create a student account" }),
    ).toHaveAttribute("href", "/signup");
    expect(screen.getByRole("link", { name: "Choose your space" })).toHaveAttribute(
      "href",
      "#workspaces",
    );
  });

  it("points mentorship and community navigation to their distinct existing sections", () => {
    const { container } = render(
      <>
        <SiteHeader />
        <FeatureShowcase />
        <CommunitySection />
      </>,
    );

    expect(screen.getByRole("link", { name: "Mentorship" })).toHaveAttribute("href", "#mentorship");
    expect(screen.getByRole("link", { name: "Community" })).toHaveAttribute("href", "#community");
    expect(container.querySelector("#opportunities")).toBeInTheDocument();
    expect(container.querySelector("#community")).toBeInTheDocument();
    expect(container.querySelector("#mentorship")).toBeInTheDocument();
  });

  it("offers a working mobile workspace navigation action", () => {
    render(<SiteHeader />);

    fireEvent.click(screen.getByRole("button", { name: "Open navigation menu" }));
    const mobileNavigation = screen.getByRole("navigation", { name: "Mobile navigation" });
    const workspaceLink = within(mobileNavigation).getByRole("link", { name: "Workspaces" });
    expect(workspaceLink).toHaveAttribute("href", "#workspaces");
    expect(
      within(mobileNavigation).getByRole("link", { name: "Choose a workspace" }),
    ).toHaveAttribute("href", "#workspaces");

    fireEvent.click(workspaceLink);
    expect(screen.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});
