import { createFileRoute } from "@tanstack/react-router";

import { TpcDashboardPage } from "@/components/tpc/tpc-dashboard-page";

export const Route = createFileRoute("/tpc/dashboard")({
  head: () => ({ meta: [{ title: "TPC dashboard · CampusLoop" }] }),
  component: TpcDashboardPage,
});
