import { createFileRoute } from "@tanstack/react-router";

import { TpcSectionPage } from "@/components/tpc/tpc-section-page";

export const Route = createFileRoute("/tpc/$section")({
  head: () => ({ meta: [{ title: "TPC workspace · CampusLoop" }] }),
  component: TpcSectionRoute,
});

function TpcSectionRoute() {
  const { section } = Route.useParams();
  return <TpcSectionPage section={section} />;
}
