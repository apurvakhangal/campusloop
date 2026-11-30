import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { AlumniAvailabilityPage } from "@/components/alumni/alumni-availability-page";
import { AlumniBookingsPage } from "@/components/alumni/alumni-bookings-page";
import { AlumniExperiencesPage } from "@/components/alumni/alumni-experiences-page";
import { AlumniProfilePage } from "@/components/alumni/alumni-profile-page";
import { AlumniRequestsPage } from "@/components/alumni/alumni-requests-page";
import { AlumniResourcesPage } from "@/components/alumni/alumni-resources-page";
import { AlumniWorkspaceLayout } from "@/components/alumni/alumni-workspace-layout";
import { AlumniDashboardPage } from "@/components/alumni/alumni-dashboard-page";

export function AlumniWorkspaceSectionPage({ section }: { section: string }) {
  switch (section) {
    case "profile":
      return <AlumniProfilePage />;
    case "mentorship-requests":
      return <AlumniRequestsPage />;
    case "availability":
      return <AlumniAvailabilityPage />;
    case "bookings":
      return <AlumniBookingsPage />;
    case "experiences":
      return <AlumniExperiencesPage />;
    case "resources":
      return <AlumniResourcesPage />;
    default:
      return (
        <AlumniWorkspaceLayout active="overview">
          <section className="student-panel student-empty-state alumni-page-empty">
            <p className="student-eyebrow">Alumni workspace</p>
            <h1>We couldn’t find that page.</h1>
            <p>Choose a workspace page from the navigation or return to your overview.</p>
            <Link className="student-text-link" to="/alumni/dashboard">
              <ArrowLeft aria-hidden="true" /> Back to overview
            </Link>
          </section>
        </AlumniWorkspaceLayout>
      );
  }
}
