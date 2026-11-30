import { Link } from "@tanstack/react-router";
import { ArrowLeft, ClipboardList } from "lucide-react";

import { TpcWorkspaceLayout } from "@/components/tpc/tpc-workspace-layout";
import { Button } from "@/components/ui/button";
import {
  TpcAnnouncementsPage,
  TpcApplicationsPage,
  TpcCompaniesPage,
  TpcCompliancePage,
  TpcDrivesPage,
  TpcExperienceVerificationPage,
  TpcRecruiterFormsPage,
  TpcReportsPage,
  TpcShortlistsPage,
} from "@/components/tpc/tpc-management-pages";
import { type TpcSectionId } from "@/lib/tpc-portal-data";

function isTpcSection(section: string): section is TpcSectionId {
  return [
    "companies",
    "drives",
    "applications",
    "shortlists",
    "announcements",
    "experience-verification",
    "recruiter-forms",
    "compliance",
    "reports",
  ].includes(section);
}

export function TpcSectionPage({ section }: { section: string }) {
  if (!isTpcSection(section)) {
    return (
      <TpcWorkspaceLayout active="overview">
        <section className="student-panel student-empty-state tpc-future-page">
          <h1>That placement-cell page isn’t available.</h1>
          <p>Choose an area from the TPC navigation or return to the overview.</p>
          <Button asChild className="campus-button campus-button--ink">
            <Link to="/tpc/dashboard">
              <ArrowLeft aria-hidden="true" /> TPC overview
            </Link>
          </Button>
        </section>
      </TpcWorkspaceLayout>
    );
  }

  switch (section) {
    case "companies":
      return <TpcCompaniesPage />;
    case "drives":
      return <TpcDrivesPage />;
    case "applications":
      return <TpcApplicationsPage />;
    case "shortlists":
      return <TpcShortlistsPage />;
    case "announcements":
      return <TpcAnnouncementsPage />;
    case "experience-verification":
      return <TpcExperienceVerificationPage />;
    case "recruiter-forms":
      return <TpcRecruiterFormsPage />;
    case "compliance":
      return <TpcCompliancePage />;
    case "reports":
      return <TpcReportsPage />;
  }
}
