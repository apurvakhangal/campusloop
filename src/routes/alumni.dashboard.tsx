import { createFileRoute } from "@tanstack/react-router";

import { AlumniDashboardPage } from "@/components/alumni/alumni-dashboard-page";

export const Route = createFileRoute("/alumni/dashboard")({
  head: () => ({ meta: [{ title: "Alumni dashboard · CampusLoop" }] }),
  component: AlumniDashboardPage,
});
